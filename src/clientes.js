// Uma parte, um único "@" e um domínio com ponto, sem espaços.
const FORMATO_EMAIL = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

export class ErroCliente extends Error {
  /** @param {'invalido' | 'inexistente' | 'duplicado'} tipo */
  constructor(tipo, mensagem) {
    super(mensagem);
    this.name = 'ErroCliente';
    this.tipo = tipo;
  }
}

function validarEmail(valor, mensagem) {
  const email = typeof valor === 'string' ? valor.trim() : '';
  if (!FORMATO_EMAIL.test(email)) {
    throw new ErroCliente('invalido', mensagem);
  }
  return email;
}

function validarDados(dados) {
  if (dados === null || typeof dados !== 'object' || Array.isArray(dados)) {
    throw new ErroCliente('invalido', 'Os dados do cliente devem ser um objeto JSON.');
  }

  const nome = typeof dados.nome === 'string' ? dados.nome.trim() : '';
  if (nome === '') {
    throw new ErroCliente('invalido', 'O campo "nome" é obrigatório e deve ser um texto não vazio.');
  }

  const email = validarEmail(
    dados.email,
    'O campo "email" é obrigatório e deve ter o formato parte@dominio.algo.',
  );

  return { nome, email };
}

/** Cria um cadastro vazio e independente, mantido somente em memória. */
export function criarCadastro() {
  const clientes = new Map();
  let proximoId = 1;

  function obter(id) {
    const cliente = clientes.get(id);
    if (!cliente) {
      throw new ErroCliente('inexistente', 'Cliente não encontrado.');
    }
    return cliente;
  }

  // No máximo um cliente tem cada email, porque o cadastro recusa repetidos.
  function encontrarPorEmail(email) {
    const procurado = email.toLowerCase();
    for (const cliente of clientes.values()) {
      if (cliente.email.toLowerCase() === procurado) return cliente;
    }
    return undefined;
  }

  function exigirEmailLivre(email, idAtual) {
    const cliente = encontrarPorEmail(email);
    if (cliente && cliente.id !== idAtual) {
      throw new ErroCliente('duplicado', 'Já existe outro cliente com este email.');
    }
  }

  // As operações devolvem cópias, para que ninguém altere o cadastro por fora.
  return {
    criar(dados) {
      const { nome, email } = validarDados(dados);
      exigirEmailLivre(email);
      const cliente = { id: proximoId, nome, email };
      proximoId += 1;
      clientes.set(cliente.id, cliente);
      return { ...cliente };
    },

    listar() {
      return Array.from(clientes.values(), (cliente) => ({ ...cliente }));
    },

    /** Devolve o nome de cada cliente, na ordem de criação e com os repetidos. */
    listarNomes() {
      return Array.from(clientes.values(), ({ nome }) => nome);
    },

    contar() {
      return clientes.size;
    },

    /** Devolve a quantidade de clientes de cada domínio de email, em minúsculas. */
    contarPorDominio() {
      const contagem = {};
      for (const { email } of clientes.values()) {
        const dominio = email.split('@')[1].toLowerCase();
        contagem[dominio] = (contagem[dominio] ?? 0) + 1;
      }
      return contagem;
    },

    existe(id) {
      return clientes.has(id);
    },

    buscar(id) {
      return { ...obter(id) };
    },

    /** Devolve uma lista com o cliente que tem o email completo, ou vazia. */
    buscarPorEmail(email) {
      const procurado = validarEmail(
        email,
        'O parâmetro "email" deve ser um email completo, no formato parte@dominio.algo.',
      );
      const cliente = encontrarPorEmail(procurado);
      return cliente ? [{ ...cliente }] : [];
    },

    atualizar(id, dados) {
      obter(id);
      const { nome, email } = validarDados(dados);
      exigirEmailLivre(email, id);
      const cliente = { id, nome, email };
      clientes.set(id, cliente);
      return { ...cliente };
    },

    excluir(id) {
      obter(id);
      clientes.delete(id);
    },
  };
}
