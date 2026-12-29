# Visão de negócio

## Domínio e propósito

O `aurora-crud-piloto` é o cadastro de clientes da Aurora Simulada, um projeto piloto que usa exclusivamente dados fictícios. Ele oferece uma API HTTP local para manter esses clientes.

## Funcionalidades atuais

- Criar, listar, consultar, atualizar e excluir clientes.
- Buscar um cliente pelo e-mail completo.
- Informar quantos clientes estão cadastrados.
- Informar se existe um cliente com determinado `id`.

Ainda não existe uma contagem de clientes por domínio de e-mail. Hoje é preciso listar todos os clientes e contar fora do cadastro. O contrato de cada operação está em [api-documentation.md](api-documentation.md).

## Regras de negócio

Cada cliente tem `id`, `nome` e `email`.

- `nome` é obrigatório e não pode ser vazio; espaços nas pontas são removidos.
- `email` é obrigatório, deve ter o formato `parte@dominio.algo` e também perde os espaços das pontas. O formato admite um único `@` e exige um ponto depois dele.
- O `email` é guardado com as maiúsculas e minúsculas enviadas.
- Dois clientes não podem ter o mesmo e-mail, sem diferenciar maiúsculas de minúsculas.
- O `id` é gerado em sequência a partir de 1, não pode ser escolhido por quem chama e não é reutilizado após uma exclusão. Por isso, o maior `id` não indica a quantidade de clientes, e um `id` já usado pode não ter mais cliente.
- A atualização é completa: exige `nome` e `email`.
- A exclusão é definitiva; não há registro de clientes excluídos.
- O cadastro começa vazio a cada início do programa.

## Usuários

O código não define perfis nem autenticação. Quem tem acesso à máquina onde a API roda pode usar todas as operações.
