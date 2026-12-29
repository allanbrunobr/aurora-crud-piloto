import { createServer } from 'node:http';

import { criarCadastro, ErroCliente } from './clientes.js';

const LIMITE_CORPO_BYTES = 100 * 1024;
const STATUS_POR_TIPO = { invalido: 400, inexistente: 404, duplicado: 409 };

class ErroHttp extends Error {
  constructor(status, mensagem, cabecalhos = {}) {
    super(mensagem);
    this.name = 'ErroHttp';
    this.status = status;
    this.cabecalhos = cabecalhos;
  }
}

function responder(res, status, corpo, cabecalhos = {}) {
  if (corpo === undefined) {
    res.writeHead(status, cabecalhos).end();
    return;
  }
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', ...cabecalhos });
  res.end(JSON.stringify(corpo));
}

async function lerJson(req) {
  let partes = [];
  let tamanho = 0;
  for await (const parte of req) {
    tamanho += parte.length;
    // Acima do limite, o resto é lido e descartado: interromper a leitura
    // fecharia a conexão antes de o cliente receber o 413.
    if (tamanho > LIMITE_CORPO_BYTES) partes = [];
    else partes.push(parte);
  }
  if (tamanho > LIMITE_CORPO_BYTES) {
    throw new ErroHttp(413, 'O corpo do pedido passa do limite de 100 KB.');
  }

  try {
    return JSON.parse(Buffer.concat(partes).toString('utf8'));
  } catch {
    throw new ErroHttp(400, 'O corpo do pedido não é um JSON válido.');
  }
}

function lerParametros(url) {
  const inicio = url.indexOf('?');
  return new URLSearchParams(inicio === -1 ? '' : url.slice(inicio));
}

function listarOuBuscar(cadastro, url) {
  const emails = lerParametros(url).getAll('email');
  if (emails.length === 0) return cadastro.listar();
  if (emails.length > 1) {
    throw new ErroHttp(400, 'O parâmetro "email" deve ser informado uma única vez.');
  }
  return cadastro.buscarPorEmail(emails[0]);
}

function rotasDaColecao(cadastro) {
  return {
    GET: (req, res) => responder(res, 200, listarOuBuscar(cadastro, req.url)),
    POST: async (req, res) => responder(res, 201, cadastro.criar(await lerJson(req))),
  };
}

function rotasDoTotal(cadastro) {
  return {
    GET: (req, res) => responder(res, 200, { total: cadastro.contar() }),
  };
}

function rotasDaContagemPorDominio(cadastro) {
  return {
    GET: (req, res) => responder(res, 200, cadastro.contarPorDominio()),
  };
}

function rotasDosNomes(cadastro) {
  return {
    GET: (req, res) => responder(res, 200, cadastro.listarNomes()),
  };
}

function rotasDaExistencia(cadastro, id) {
  return {
    GET: (req, res) => responder(res, 200, { existe: cadastro.existe(id) }),
  };
}

function rotasDoCliente(cadastro, id) {
  return {
    GET: (req, res) => responder(res, 200, cadastro.buscar(id)),
    PUT: async (req, res) => {
      // Cliente inexistente responde 404 mesmo quando o corpo é inválido.
      cadastro.buscar(id);
      responder(res, 200, cadastro.atualizar(id, await lerJson(req)));
    },
    DELETE: (req, res) => {
      cadastro.excluir(id);
      responder(res, 204);
    },
  };
}

function encontrarRotas(cadastro, caminho) {
  if (caminho === '/clientes') return rotasDaColecao(cadastro);
  // Os caminhos fixos vêm antes do padrão por id, que os trataria como ids inválidos.
  if (caminho === '/clientes/total') return rotasDoTotal(cadastro);
  if (caminho === '/clientes/contagem-por-dominio') return rotasDaContagemPorDominio(cadastro);
  if (caminho === '/clientes/nomes') return rotasDosNomes(cadastro);

  const [, textoId, finalExiste] = caminho.match(/^\/clientes\/([^/]+)(\/existe)?$/) ?? [];
  if (textoId === undefined) {
    throw new ErroHttp(404, 'Caminho não encontrado.');
  }
  // Um id que não é inteiro positivo vira NaN, que nenhum cliente possui.
  const id = /^[1-9]\d*$/.test(textoId) ? Number(textoId) : NaN;
  return finalExiste ? rotasDaExistencia(cadastro, id) : rotasDoCliente(cadastro, id);
}

async function atender(cadastro, req, res) {
  const rotas = encontrarRotas(cadastro, req.url.split('?')[0]);
  if (!Object.hasOwn(rotas, req.method)) {
    throw new ErroHttp(405, `Método ${req.method} não suportado neste caminho.`, {
      Allow: Object.keys(rotas).join(', '),
    });
  }
  await rotas[req.method](req, res);
}

function responderErro(res, erro) {
  if (erro instanceof ErroCliente) {
    responder(res, STATUS_POR_TIPO[erro.tipo], { erro: erro.message });
  } else if (erro instanceof ErroHttp) {
    responder(res, erro.status, { erro: erro.message }, erro.cabecalhos);
  } else {
    console.error('Falha inesperada ao atender o pedido:', erro);
    if (res.headersSent) res.destroy();
    else responder(res, 500, { erro: 'Erro interno do servidor.' });
  }
}

/** Cria o servidor HTTP da API, ainda sem escutar em nenhuma porta. */
export function criarApi(cadastro = criarCadastro()) {
  return createServer((req, res) => {
    atender(cadastro, req, res).catch((erro) => responderErro(res, erro));
  });
}
