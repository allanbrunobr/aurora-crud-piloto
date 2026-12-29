import assert from 'node:assert/strict';
import { once } from 'node:events';
import { test } from 'node:test';

import { criarApi } from '../src/api.js';

const ANA = { nome: 'Ana Fictícia', email: 'ana@example.com' };
const BRUNO = { nome: 'Bruno Inventado', email: 'bruno@example.com' };

/** Sobe uma API vazia em porta livre e devolve a função que faz os pedidos. */
async function iniciarApi(t) {
  const servidor = criarApi();
  servidor.listen(0, '127.0.0.1');
  await once(servidor, 'listening'); // rejeita se o servidor emitir "error"
  t.after(() => {
    servidor.close();
    servidor.closeAllConnections();
  });
  const base = `http://127.0.0.1:${servidor.address().port}`;

  // Um corpo em texto é enviado como está, para permitir JSON malformado.
  return async function pedir(method, caminho, corpo) {
    const resposta = await fetch(base + caminho, {
      method,
      headers: corpo === undefined ? {} : { 'Content-Type': 'application/json' },
      body: corpo === undefined || typeof corpo === 'string' ? corpo : JSON.stringify(corpo),
    });
    const texto = await resposta.text();
    return {
      status: resposta.status,
      cabecalhos: resposta.headers,
      texto,
      corpo: texto === '' ? undefined : JSON.parse(texto),
    };
  };
}

function conferirErro(resposta, status) {
  assert.equal(resposta.status, status);
  assert.match(resposta.cabecalhos.get('content-type'), /^application\/json/);
  assert.deepEqual(Object.keys(resposta.corpo), ['erro']);
  assert.equal(typeof resposta.corpo.erro, 'string');
  assert.notEqual(resposta.corpo.erro.trim(), '');
}

async function conferirLista(pedir, esperada) {
  const resposta = await pedir('GET', '/clientes');
  assert.equal(resposta.status, 200);
  assert.deepEqual(resposta.corpo, esperada);
}

test('criar com dados válidos responde 201 e ignora o id enviado', async (t) => {
  const pedir = await iniciarApi(t);

  const resposta = await pedir('POST', '/clientes', { ...ANA, id: 99 });

  assert.equal(resposta.status, 201);
  assert.deepEqual(resposta.corpo, { id: 1, ...ANA });
  await conferirLista(pedir, [{ id: 1, ...ANA }]);
});

test('criar com dados inválidos responde 400 e não grava nada', async (t) => {
  const pedir = await iniciarApi(t);

  conferirErro(await pedir('POST', '/clientes', { nome: ANA.nome }), 400);
  conferirErro(await pedir('POST', '/clientes', { ...ANA, nome: '   ' }), 400);
  conferirErro(await pedir('POST', '/clientes', '{"nome": '), 400);

  await conferirLista(pedir, []);
});

test('listar responde 200 com a lista vazia e depois com os dois clientes', async (t) => {
  const pedir = await iniciarApi(t);
  await conferirLista(pedir, []);

  await pedir('POST', '/clientes', ANA);
  await pedir('POST', '/clientes', BRUNO);

  await conferirLista(pedir, [{ id: 1, ...ANA }, { id: 2, ...BRUNO }]);
});

test('buscar cliente existente responde 200 com os dados dele', async (t) => {
  const pedir = await iniciarApi(t);
  await pedir('POST', '/clientes', ANA);
  await pedir('POST', '/clientes', BRUNO);

  const resposta = await pedir('GET', '/clientes/2');

  assert.equal(resposta.status, 200);
  assert.deepEqual(resposta.corpo, { id: 2, ...BRUNO });
});

test('buscar cliente inexistente ou com id não numérico responde 404', async (t) => {
  const pedir = await iniciarApi(t);
  await pedir('POST', '/clientes', ANA);

  conferirErro(await pedir('GET', '/clientes/999'), 404);
  conferirErro(await pedir('GET', '/clientes/abc'), 404);
});

test('atualizar com PUT completo troca os dois campos e mantém o id', async (t) => {
  const pedir = await iniciarApi(t);
  await pedir('POST', '/clientes', ANA);

  const resposta = await pedir('PUT', '/clientes/1', { ...BRUNO, id: 99 });

  assert.equal(resposta.status, 200);
  assert.deepEqual(resposta.corpo, { id: 1, ...BRUNO });
  await conferirLista(pedir, [{ id: 1, ...BRUNO }]);
});

test('atualizar só com o nome responde 400 e não muda o cliente', async (t) => {
  const pedir = await iniciarApi(t);
  await pedir('POST', '/clientes', ANA);

  conferirErro(await pedir('PUT', '/clientes/1', { nome: 'Ana Alterada' }), 400);

  await conferirLista(pedir, [{ id: 1, ...ANA }]);
});

test('atualizar cliente inexistente responde 404 com dados válidos e inválidos', async (t) => {
  const pedir = await iniciarApi(t);

  conferirErro(await pedir('PUT', '/clientes/999', ANA), 404);
  conferirErro(await pedir('PUT', '/clientes/999', { nome: ANA.nome }), 404);
  conferirErro(await pedir('PUT', '/clientes/999', '{"nome": '), 404);

  await conferirLista(pedir, []);
});

test('excluir cliente existente responde 204 sem corpo e depois 404', async (t) => {
  const pedir = await iniciarApi(t);
  await pedir('POST', '/clientes', ANA);
  await pedir('POST', '/clientes', BRUNO);

  const resposta = await pedir('DELETE', '/clientes/1');

  assert.equal(resposta.status, 204);
  assert.equal(resposta.texto, '');
  conferirErro(await pedir('GET', '/clientes/1'), 404);
  await conferirLista(pedir, [{ id: 2, ...BRUNO }]);
});

test('excluir cliente inexistente responde 404 e mantém os demais', async (t) => {
  const pedir = await iniciarApi(t);
  await pedir('POST', '/clientes', ANA);

  conferirErro(await pedir('DELETE', '/clientes/999'), 404);

  await conferirLista(pedir, [{ id: 1, ...ANA }]);
});

test('email repetido responde 409 ao criar e ao atualizar, sem gravar nada', async (t) => {
  const pedir = await iniciarApi(t);
  await pedir('POST', '/clientes', ANA);
  await pedir('POST', '/clientes', BRUNO);
  const repetido = { nome: 'Carla Imaginária', email: 'ANA@example.com' };

  conferirErro(await pedir('POST', '/clientes', repetido), 409);
  conferirErro(await pedir('PUT', '/clientes/2', repetido), 409);

  await conferirLista(pedir, [{ id: 1, ...ANA }, { id: 2, ...BRUNO }]);
});

test('caminho desconhecido responde 404 e método não suportado responde 405', async (t) => {
  const pedir = await iniciarApi(t);
  await pedir('POST', '/clientes', ANA);

  conferirErro(await pedir('GET', '/desconhecido'), 404);

  const resposta = await pedir('PATCH', '/clientes/1', { nome: 'Ana Alterada' });
  conferirErro(resposta, 405);
  assert.equal(resposta.cabecalhos.get('allow'), 'GET, PUT, DELETE');
  await conferirLista(pedir, [{ id: 1, ...ANA }]);
});

const ANA_FICTICIA = { id: 1, nome: 'Ana Fictícia', email: 'Ana.Ficticia@example.com' };
const BIA_TESTE = { id: 2, nome: 'Bia Inventada', email: 'bia+teste@example.com' };

/** Sobe uma API com os dois clientes dos critérios de aceite da busca. */
async function iniciarApiComClientes(t) {
  const pedir = await iniciarApi(t);
  for (const { nome, email } of [ANA_FICTICIA, BIA_TESTE]) {
    await pedir('POST', '/clientes', { nome, email });
  }
  return pedir;
}

// Os endereços são escritos já codificados: uma função de codificação
// esconderia o caso do "+" que chega sem codificar.
async function conferirBusca(pedir, consulta, esperada) {
  const resposta = await pedir('GET', `/clientes${consulta}`);
  assert.equal(resposta.status, 200, consulta);
  assert.deepEqual(resposta.corpo, esperada, consulta);
}

test('buscar por email cadastrado responde 200 só com esse cliente', async (t) => {
  const pedir = await iniciarApiComClientes(t);

  await conferirBusca(pedir, '?email=Ana.Ficticia@example.com', [ANA_FICTICIA]);
});

test('buscar por email ignora a caixa e exige o email completo', async (t) => {
  const pedir = await iniciarApiComClientes(t);

  await conferirBusca(pedir, '?email=ANA.FICTICIA@EXAMPLE.COM', [ANA_FICTICIA]);
  await conferirBusca(pedir, '?email=ana.ficticia@example.com', [ANA_FICTICIA]);
  await conferirBusca(pedir, '?email=ficticia@example.com', []);
});

test('buscar por email desconhecido responde 200 com lista vazia', async (t) => {
  const pedir = await iniciarApiComClientes(t);

  await conferirBusca(pedir, '?email=ninguem@example.com', []);
});

test('buscar por email remove espaços das pontas e só aceita "+" codificado', async (t) => {
  const pedir = await iniciarApiComClientes(t);

  await conferirBusca(pedir, '?email=%20ana.ficticia@example.com%20', [ANA_FICTICIA]);
  await conferirBusca(pedir, '?email=bia%2Bteste@example.com', [BIA_TESTE]);
  conferirErro(await pedir('GET', '/clientes?email=bia+teste@example.com'), 400);
});

test('buscar por email vazio ou fora do formato responde 400', async (t) => {
  const pedir = await iniciarApiComClientes(t);

  conferirErro(await pedir('GET', '/clientes?email='), 400);
  conferirErro(await pedir('GET', '/clientes?email=%20'), 400);
  conferirErro(await pedir('GET', '/clientes?email=ana'), 400);
});

test('buscar com o parâmetro email repetido responde 400', async (t) => {
  const pedir = await iniciarApiComClientes(t);

  conferirErro(
    await pedir('GET', '/clientes?email=ana.ficticia@example.com&email=ninguem@example.com'),
    400,
  );
});

test('listar sem o parâmetro email traz todos e ignora outros parâmetros', async (t) => {
  const pedir = await iniciarApiComClientes(t);

  await conferirBusca(pedir, '', [ANA_FICTICIA, BIA_TESTE]);
  await conferirBusca(pedir, '?nome=Ana', [ANA_FICTICIA, BIA_TESTE]);
  await conferirBusca(pedir, '?nome=Ana&email=ninguem@example.com', []);
});

async function conferirTotal(pedir, esperado, consulta = '') {
  const resposta = await pedir('GET', `/clientes/total${consulta}`);
  assert.equal(resposta.status, 200);
  assert.match(resposta.cabecalhos.get('content-type'), /^application\/json/);
  assert.equal(resposta.texto, `{"total":${esperado}}`);
}

test('total com o cadastro vazio responde 200 com zero', async (t) => {
  const pedir = await iniciarApi(t);

  await conferirTotal(pedir, 0);
});

test('total acompanha criação, atualização e exclusão de clientes', async (t) => {
  const pedir = await iniciarApiComClientes(t);
  await conferirTotal(pedir, 2);

  await pedir('POST', '/clientes', BRUNO);
  await conferirTotal(pedir, 3);

  const atualizacao = await pedir('PUT', '/clientes/3', { ...BRUNO, nome: 'Bruno Alterado' });
  assert.equal(atualizacao.status, 200);
  await conferirTotal(pedir, 3);

  // O maior id continua 3: o total não pode vir dele.
  const exclusao = await pedir('DELETE', '/clientes/1');
  assert.equal(exclusao.status, 204);
  await conferirTotal(pedir, 2);
});

test('total ignora parâmetros, inclusive email', async (t) => {
  const pedir = await iniciarApi(t);
  await pedir('POST', '/clientes', ANA);
  await pedir('POST', '/clientes', BRUNO);

  await conferirTotal(pedir, 2, '?email=ana@example.com');
});

test('total recusa outros métodos com 405 e não altera os clientes', async (t) => {
  const pedir = await iniciarApiComClientes(t);

  for (const metodo of ['POST', 'PUT', 'DELETE']) {
    const resposta = await pedir(metodo, '/clientes/total', metodo === 'DELETE' ? undefined : BRUNO);
    conferirErro(resposta, 405);
    assert.equal(resposta.cabecalhos.get('allow'), 'GET', metodo);
  }

  await conferirLista(pedir, [ANA_FICTICIA, BIA_TESTE]);
});

async function conferirExistencia(pedir, id, esperado, consulta = '') {
  const caminho = `/clientes/${id}/existe${consulta}`;
  const resposta = await pedir('GET', caminho);
  assert.equal(resposta.status, 200, caminho);
  assert.match(resposta.cabecalhos.get('content-type'), /^application\/json/);
  assert.equal(resposta.texto, `{"existe":${esperado}}`, caminho);
}

test('existe responde true para cliente cadastrado e false para os demais', async (t) => {
  const pedir = await iniciarApiComClientes(t);
  await conferirExistencia(pedir, 1, true);
  await conferirExistencia(pedir, 999, false);

  const exclusao = await pedir('DELETE', '/clientes/1');
  assert.equal(exclusao.status, 204);
  await conferirExistencia(pedir, 1, false);
});

test('existe com id que não é inteiro positivo responde 200 com false', async (t) => {
  const pedir = await iniciarApiComClientes(t);

  await conferirExistencia(pedir, 'abc', false);
  await conferirExistencia(pedir, 0, false);
});

test('existe ignora parâmetros, inclusive email', async (t) => {
  const pedir = await iniciarApiComClientes(t);

  await conferirExistencia(pedir, 1, true, '?email=ninguem@example.com');
});

test('existe recusa outros métodos com 405 e não altera os clientes', async (t) => {
  const pedir = await iniciarApiComClientes(t);

  for (const metodo of ['POST', 'PUT', 'DELETE']) {
    const resposta = await pedir(metodo, '/clientes/1/existe', metodo === 'DELETE' ? undefined : BRUNO);
    conferirErro(resposta, 405);
    assert.equal(resposta.cabecalhos.get('allow'), 'GET', metodo);
  }

  await conferirLista(pedir, [ANA_FICTICIA, BIA_TESTE]);
});

// Compara objetos, e não o texto, porque a ordem dos domínios não é garantida.
async function conferirContagemPorDominio(pedir, esperada) {
  const resposta = await pedir('GET', '/clientes/contagem-por-dominio');
  assert.equal(resposta.status, 200);
  assert.match(resposta.cabecalhos.get('content-type'), /^application\/json/);
  assert.deepEqual(resposta.corpo, esperada);
}

test('contagem por domínio responde 200 com a quantidade de cada domínio', async (t) => {
  const pedir = await iniciarApi(t);
  await pedir('POST', '/clientes', ANA);
  await pedir('POST', '/clientes', { nome: 'Bia Inventada', email: 'bia@example.com' });
  await pedir('POST', '/clientes', { nome: 'Caio Imaginário', email: 'caio@example.org' });

  await conferirContagemPorDominio(pedir, { 'example.com': 2, 'example.org': 1 });
});

test('contagem por domínio começa vazia e acompanha as mudanças do cadastro', async (t) => {
  const pedir = await iniciarApi(t);
  await conferirContagemPorDominio(pedir, {});

  await pedir('POST', '/clientes', ANA);
  await conferirContagemPorDominio(pedir, { 'example.com': 1 });
  await pedir('POST', '/clientes', BRUNO);
  await conferirContagemPorDominio(pedir, { 'example.com': 2 });

  const atualizacao = await pedir('PUT', '/clientes/1', { ...ANA, email: 'ana@example.org' });
  assert.equal(atualizacao.status, 200);
  await conferirContagemPorDominio(pedir, { 'example.com': 1, 'example.org': 1 });

  const exclusao = await pedir('DELETE', '/clientes/2');
  assert.equal(exclusao.status, 204);
  await conferirContagemPorDominio(pedir, { 'example.org': 1 });
});

test('contagem por domínio recusa outros métodos com 405 e não altera os clientes', async (t) => {
  const pedir = await iniciarApiComClientes(t);

  for (const metodo of ['POST', 'PUT', 'DELETE']) {
    const corpo = metodo === 'DELETE' ? undefined : BRUNO;
    const resposta = await pedir(metodo, '/clientes/contagem-por-dominio', corpo);
    conferirErro(resposta, 405);
    assert.equal(resposta.cabecalhos.get('allow'), 'GET', metodo);
  }

  await conferirLista(pedir, [ANA_FICTICIA, BIA_TESTE]);
});

async function conferirNomes(pedir, esperados) {
  const resposta = await pedir('GET', '/clientes/nomes');
  assert.equal(resposta.status, 200);
  assert.match(resposta.cabecalhos.get('content-type'), /^application\/json/);
  assert.deepEqual(resposta.corpo, esperados);
}

test('nomes responde 200 só com os nomes, na ordem de criação', async (t) => {
  const pedir = await iniciarApi(t);
  await pedir('POST', '/clientes', BRUNO);
  await pedir('POST', '/clientes', ANA);

  await conferirNomes(pedir, [BRUNO.nome, ANA.nome]);
});

test('nomes começa com a lista vazia e acompanha as mudanças do cadastro', async (t) => {
  const pedir = await iniciarApi(t);
  await conferirNomes(pedir, []);

  await pedir('POST', '/clientes', ANA);
  await conferirNomes(pedir, [ANA.nome]);
  await pedir('POST', '/clientes', BRUNO);
  await conferirNomes(pedir, [ANA.nome, BRUNO.nome]);

  const atualizacao = await pedir('PUT', '/clientes/1', { ...ANA, nome: 'Zoe Fictícia' });
  assert.equal(atualizacao.status, 200);
  await conferirNomes(pedir, ['Zoe Fictícia', BRUNO.nome]);

  const exclusao = await pedir('DELETE', '/clientes/1');
  assert.equal(exclusao.status, 204);
  await conferirNomes(pedir, [BRUNO.nome]);
});

test('nomes recusa outros métodos com 405 e não altera os clientes', async (t) => {
  const pedir = await iniciarApiComClientes(t);

  for (const metodo of ['POST', 'PUT', 'DELETE']) {
    const resposta = await pedir(metodo, '/clientes/nomes', metodo === 'DELETE' ? undefined : BRUNO);
    conferirErro(resposta, 405);
    assert.equal(resposta.cabecalhos.get('allow'), 'GET', metodo);
  }

  await conferirLista(pedir, [ANA_FICTICIA, BIA_TESTE]);
});
