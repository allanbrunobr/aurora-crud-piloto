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
