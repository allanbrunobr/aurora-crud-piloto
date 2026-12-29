# Perguntas — Análise de Requisitos

## Q1. [Dono do produto] Id inválido

O que a verificação deve responder quando o id não é um número inteiro positivo, como em `/clientes/abc/existe` ou `/clientes/0/existe`? O pedido define a resposta para clientes que existem ou não, mas não para esse caso. Hoje, `GET /clientes/abc` responde 404 com "Cliente não encontrado.", a mesma resposta de um id que nunca foi cadastrado.

- A. 200 com `{"existe": false}`: nenhum cliente tem esse id, então quem chama nunca precisa tratar erro
- B. 400 com mensagem de erro: avisa que o id foi escrito errado
- C. 404 com mensagem de erro, como na busca de cliente atual
- X. Other (please specify)

[Answer]: A
