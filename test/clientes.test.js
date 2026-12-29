import assert from 'node:assert/strict';
import { test } from 'node:test';

import { criarCadastro } from '../src/clientes.js';

const ANA = { nome: 'Ana Fictícia', email: 'ana@example.com' };
const BRUNO = { nome: 'Bruno Inventado', email: 'bruno@example.com' };

test('id é sequencial, ignorado quando enviado e não reutilizado após exclusão', () => {
  const cadastro = criarCadastro();

  assert.deepEqual(cadastro.criar({ ...ANA, id: 99 }), { id: 1, ...ANA });
  assert.equal(cadastro.criar(BRUNO).id, 2);

  cadastro.excluir(2);
  assert.equal(cadastro.criar(BRUNO).id, 3);
  assert.deepEqual(cadastro.listar().map(({ id }) => id), [1, 3]);
});

test('recusa cada tipo de dado inválido sem gravar nada', () => {
  const cadastro = criarCadastro();
  const existente = cadastro.criar(ANA);
  const invalidos = [
    undefined,
    null,
    'texto',
    [],
    { email: BRUNO.email },
    { ...BRUNO, nome: 123 },
    { ...BRUNO, nome: '   ' },
    { nome: BRUNO.nome },
    { ...BRUNO, email: 123 },
    { ...BRUNO, email: '' },
    { ...BRUNO, email: 'sem-arroba.example.com' },
    { ...BRUNO, email: '@example.com' },
    { ...BRUNO, email: 'bruno@example' },
    { ...BRUNO, email: 'bruno@@example.com' },
    { ...BRUNO, email: 'bruno silva@example.com' },
    { ...BRUNO, email: 'bruno@example.' },
  ];

  for (const dados of invalidos) {
    const descricao = `deveria recusar ${JSON.stringify(dados)}`;
    assert.throws(() => cadastro.criar(dados), { tipo: 'invalido' }, descricao);
    assert.throws(() => cadastro.atualizar(1, dados), { tipo: 'invalido' }, descricao);
  }
  assert.deepEqual(cadastro.listar(), [existente]);
});

test('recusa email repetido com outra caixa ou espaços e aceita manter o próprio', () => {
  const cadastro = criarCadastro();
  cadastro.criar(ANA);
  cadastro.criar(BRUNO);

  for (const email of ['ANA@example.com', '  ana@example.com  ']) {
    assert.throws(() => cadastro.criar({ nome: 'Carla Imaginária', email }), { tipo: 'duplicado' });
    assert.throws(() => cadastro.atualizar(2, { nome: 'Bruno Alterado', email }), { tipo: 'duplicado' });
  }
  assert.deepEqual(cadastro.listar(), [{ id: 1, ...ANA }, { id: 2, ...BRUNO }]);

  const atualizado = cadastro.atualizar(1, { nome: ' Ana Renomeada ', email: ' Ana@example.com ' });
  assert.deepEqual(atualizado, { id: 1, nome: 'Ana Renomeada', email: 'Ana@example.com' });
  assert.deepEqual(cadastro.buscar(1), atualizado);
});

test('busca por email completo ignora caixa e espaços nas pontas e devolve cópia', () => {
  const cadastro = criarCadastro();
  const ana = cadastro.criar({ ...ANA, email: 'Ana.Ficticia@example.com' });
  cadastro.criar(BRUNO);

  for (const email of ['Ana.Ficticia@example.com', 'ANA.FICTICIA@EXAMPLE.COM', '  ana.ficticia@example.com  ']) {
    assert.deepEqual(cadastro.buscarPorEmail(email), [ana]);
  }
  for (const email of ['ficticia@example.com', 'ninguem@example.com']) {
    assert.deepEqual(cadastro.buscarPorEmail(email), []);
  }

  const resultado = cadastro.buscarPorEmail(ana.email);
  resultado[0].nome = 'Nome Alterado';
  resultado.pop();
  assert.deepEqual(cadastro.buscarPorEmail(ana.email), [ana]);
});

test('busca por email recusa valor ausente, vazio ou fora do formato', () => {
  const cadastro = criarCadastro();
  cadastro.criar(ANA);

  for (const email of [undefined, '', '   ', 'ana', 'ana@example', 'ana silva@example.com']) {
    const descricao = `deveria recusar ${JSON.stringify(email)}`;
    assert.throws(() => cadastro.buscarPorEmail(email), { tipo: 'invalido' }, descricao);
  }
});

test('contar acompanha criação e exclusão e não muda ao atualizar ou recusar dados', () => {
  const cadastro = criarCadastro();
  assert.equal(cadastro.contar(), 0);

  cadastro.criar(ANA);
  assert.equal(cadastro.contar(), 1);
  cadastro.criar(BRUNO);
  assert.equal(cadastro.contar(), 2);

  cadastro.atualizar(1, { ...ANA, nome: 'Ana Renomeada' });
  assert.equal(cadastro.contar(), 2);
  assert.throws(() => cadastro.criar({ nome: 'Carla Imaginária' }), { tipo: 'invalido' });
  assert.equal(cadastro.contar(), 2);

  // Resta só o cliente de id 2: o total não pode vir do maior id.
  cadastro.excluir(1);
  assert.equal(cadastro.contar(), 1);
});

test('existe só é verdadeiro para o id de um cliente que continua cadastrado', () => {
  const cadastro = criarCadastro();
  cadastro.criar(ANA);
  cadastro.criar(BRUNO);

  assert.equal(cadastro.existe(1), true);
  assert.equal(cadastro.existe(999), false);
  assert.equal(cadastro.existe(NaN), false);

  cadastro.excluir(1);
  assert.equal(cadastro.existe(1), false);
  assert.equal(cadastro.existe(2), true);
});

test('contagem por domínio começa vazia e acompanha criar, atualizar e excluir', () => {
  const cadastro = criarCadastro();
  assert.deepEqual(cadastro.contarPorDominio(), {});

  cadastro.criar(ANA);
  assert.deepEqual(cadastro.contarPorDominio(), { 'example.com': 1 });
  cadastro.criar(BRUNO);
  assert.deepEqual(cadastro.contarPorDominio(), { 'example.com': 2 });

  cadastro.atualizar(1, { ...ANA, email: 'ana@example.org' });
  assert.deepEqual(cadastro.contarPorDominio(), { 'example.com': 1, 'example.org': 1 });

  // Um domínio sem clientes some, em vez de aparecer com zero.
  cadastro.excluir(2);
  assert.deepEqual(cadastro.contarPorDominio(), { 'example.org': 1 });
  cadastro.excluir(1);
  assert.deepEqual(cadastro.contarPorDominio(), {});
});

test('contagem por domínio separa o subdomínio do domínio principal', () => {
  const cadastro = criarCadastro();
  cadastro.criar(ANA);
  cadastro.criar({ ...BRUNO, email: 'bruno@vendas.example.com' });

  assert.deepEqual(cadastro.contarPorDominio(), { 'example.com': 1, 'vendas.example.com': 1 });
});

test('contagem por domínio ignora a caixa e não muda o email guardado', () => {
  const cadastro = criarCadastro();
  const ana = cadastro.criar({ ...ANA, email: 'Ana@Example.com' });
  cadastro.criar(BRUNO);

  assert.deepEqual(cadastro.contarPorDominio(), { 'example.com': 2 });
  assert.equal(ana.email, 'Ana@Example.com');
  assert.deepEqual(cadastro.buscar(1), ana);
});

test('nomes começam vazios, acompanham o cadastro e mantêm a posição ao atualizar', () => {
  const cadastro = criarCadastro();
  assert.deepEqual(cadastro.listarNomes(), []);

  cadastro.criar(ANA);
  assert.deepEqual(cadastro.listarNomes(), [ANA.nome]);
  cadastro.criar(BRUNO);
  assert.deepEqual(cadastro.listarNomes(), [ANA.nome, BRUNO.nome]);

  cadastro.atualizar(1, { ...ANA, nome: 'Zoe Fictícia' });
  assert.deepEqual(cadastro.listarNomes(), ['Zoe Fictícia', BRUNO.nome]);

  cadastro.excluir(1);
  assert.deepEqual(cadastro.listarNomes(), [BRUNO.nome]);
});

test('nomes repetidos saem um por cliente, na ordem de criação e não na alfabética', () => {
  const cadastro = criarCadastro();
  cadastro.criar(BRUNO);
  cadastro.criar(ANA);
  cadastro.criar({ ...BRUNO, email: 'outro.bruno@example.com' });

  assert.deepEqual(cadastro.listarNomes(), [BRUNO.nome, ANA.nome, BRUNO.nome]);
});
