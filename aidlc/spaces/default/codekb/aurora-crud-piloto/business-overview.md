# Business Overview

## Business Context

O projeto é um cadastro de clientes da Aurora Simulada, empresa fictícia. É um piloto e usa exclusivamente dados fictícios (`README.md:1-3`, `package.json:4`).

## Purpose

Manter uma lista de clientes, cada um com nome e e-mail, por meio de uma API HTTP de uso local.

## Key Functionality

| Função | O que faz |
|---|---|
| Criar | Registra nome e e-mail e atribui um id sequencial |
| Listar | Devolve todos os clientes |
| Buscar | Devolve um cliente pelo id |
| Atualizar | Substitui nome e e-mail e mantém o id |
| Excluir | Remove o cliente; o id não é reutilizado |

O contrato de cada operação está em `api-documentation.md`.

## Business Rules

- **Nome obrigatório**: texto não vazio; espaços nas pontas são removidos (`src/clientes.js:18-21`).
- **E-mail obrigatório e com formato válido**: espaços nas pontas são removidos e a caixa original é mantida (`src/clientes.js:23-28`).
- **E-mail único**: a comparação não diferencia maiúsculas de minúsculas; o cliente pode manter o próprio e-mail ao ser atualizado (`src/clientes.js:44-51`).
- **Id definido pelo sistema**: um id enviado no pedido é ignorado (`src/clientes.js:56-58`, `:74-76`).

## Domain Terms

- **Cliente**: registro com `id`, `nome` e `email`.
- **Cadastro**: conjunto de clientes mantido em memória enquanto o processo está ativo.
