# Perguntas — Análise de Requisitos

## Q1. [Dono do produto] Email repetido

Dois clientes podem ter o mesmo email? A resposta define se criar ou atualizar um cliente pode ser recusado por duplicidade.

- A. Não: recusar com erro de conflito (HTTP 409), sem diferenciar maiúsculas de minúsculas
- B. Sim: emails repetidos são aceitos
- C. Not yet defined (ainda não definido)
- X. Other (please specify)

[Answer]: A
**Mode:** chat — 2026-12-29T05:35:33Z
**Observação da pessoa:** "bloquear email repetido"

## Q2. [Desenvolvedor] Identificador do cliente

Quem define o id e em que formato? A resposta define o endereço de cada cliente na API.

- A. A API gera um número sequencial (1, 2, 3...), e um id enviado por quem chama é ignorado
- B. A API gera um UUID, e um id enviado por quem chama é ignorado
- C. Quem chama a API informa o id
- X. Other (please specify)

[Answer]: A
**Mode:** chat — 2026-12-29T05:35:33Z
**Observação da pessoa:** "id numérico sequencial gerado pela API"

## Q3. [Desenvolvedor] Forma de atualizar

Ao atualizar um cliente, o que quem chama precisa enviar?

- A. Nome e email completos, sempre (PUT)
- B. Só os campos que mudam (PATCH)
- C. As duas formas (PUT e PATCH)
- X. Other (please specify)

[Answer]: A
**Mode:** chat — 2026-12-29T05:35:33Z
**Observação da pessoa:** "PUT completo"

## Q4. [Qualidade] Mínimo de testes

A meta aprovada é 100% dos testes passando, mas ela não diz o que precisa ser testado. Qual é o mínimo?

- A. Cada operação (criar, listar, consultar por id, atualizar, excluir) com o caso de sucesso, mais os erros de dados inválidos e de cliente inexistente
- B. Só o caso de sucesso de cada operação
- C. Not yet defined (ainda não definido)
- X. Other (please specify)

[Answer]: A
**Mode:** chat — 2026-12-29T05:35:33Z
**Observação da pessoa:** "testar as quatro operações, dados inválidos e cliente inexistente"

## Consolidated Summary Confirmation

- Email repetido: bloqueado ao criar e ao atualizar, com erro de conflito (HTTP 409), sem diferenciar maiúsculas de minúsculas (Q1)
- Identificador: número sequencial (1, 2, 3...) gerado pela API; um id enviado por quem chama é ignorado (Q2)
- Atualização: PUT completo, sempre com nome e email (Q3)
- Testes: sucesso de criar, consultar (listar todos e buscar por id), atualizar e excluir, mais os erros de dados inválidos e de cliente inexistente nas operações em que cada um pode ocorrer (Q4)
- Restrições do pedido: Node.js sem dependências, dados em memória, testes com node:test e somente dados fictícios

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
