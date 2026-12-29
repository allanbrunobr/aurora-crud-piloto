# Requisitos — Verificação de Existência de Cliente da Aurora Simulada

Fontes:

- [desc]: o pedido original.
- [intent-statement]: o documento de intenção, `intent-statement.md`.
- [Q1]: a resposta de `requirements-analysis-questions.md`.
- [código]: comportamento atual, descrito em `business-overview.md`, `architecture.md` e `code-structure.md`, e conferido em `src/api.js`.
- [suposição]: detalhe que nenhuma fonte define; está explicado em Assumptions.

## Intent Analysis

Hoje, para saber se um cliente existe, é preciso buscar os dados dele e tratar a resposta de erro quando ele não existe. A mudança permite perguntar só pela existência e receber sempre uma resposta de sucesso. [intent-statement] [desc]

O resultado está certo quando a resposta é correta para clientes cadastrados, nunca cadastrados e excluídos, e 100% dos testes passam, os 30 atuais e os novos. [intent-statement] [código]

- **Tipo**: melhoria em código existente
- **Tamanho**: mínima; afeta a API HTTP (`src/api.js`) e, se necessário, o cadastro (`src/clientes.js`) [desc] [código]
- **Quem usa**: desenvolvedores que chamam a API local [intent-statement]

## Functional Requirements

### FR1 — Verificar se um cliente existe

- **FR1.1**: `GET /clientes/{id}/existe`, com o id de um cliente cadastrado, responde 200 com o corpo `{"existe": true}`, sem nenhum outro campo. [desc]
- **FR1.2**: com um id que nunca foi cadastrado, ou de um cliente já excluído, responde 200 com o corpo `{"existe": false}`, sem nenhum outro campo. [desc] [intent-statement]
- **FR1.3**: com um id que não é um número inteiro positivo, responde 200 com o corpo `{"existe": false}`. [Q1]
- **FR1.4**: parâmetros no pedido são ignorados. [suposição]

### FR2 — Recusar outros métodos

- **FR2.1**: qualquer método diferente de `GET` em `/clientes/{id}/existe` responde 405, com o cabeçalho `Allow: GET` e um corpo JSON com uma mensagem em português no campo `erro`. A resposta a `HEAD` não leva corpo, porque HTTP não permite. [suposição] [código]

### FR3 — Preservar o comportamento atual

- **FR3.1**: as rotas `/clientes`, `/clientes/total` e `/clientes/{id}` continuam iguais, inclusive o 404 de `GET /clientes/{id}` quando o cliente não existe. [intent-statement] [código]

### Critérios de aceite

| Requisito | Dado | Quando | Então |
|---|---|---|---|
| FR1.1 | cliente 1 cadastrado | envio `GET /clientes/1/existe` | 200, corpo exatamente `{"existe": true}` |
| FR1.2 | só o cliente 1 cadastrado | envio `GET /clientes/999/existe` | 200, corpo exatamente `{"existe": false}` |
| FR1.2 | cliente 1 cadastrado e depois excluído | envio `GET /clientes/1/existe` | 200, corpo exatamente `{"existe": false}` |
| FR1.3 | cliente 1 cadastrado | envio `GET` a `/clientes/abc/existe` e a `/clientes/0/existe` | 200 nos dois casos, corpo exatamente `{"existe": false}` |
| FR1.4 | cliente 1 cadastrado | envio `GET /clientes/1/existe?email=ninguem@example.com` | 200, `{"existe": true}` |
| FR2.1 | cliente 1 cadastrado | envio `POST`, `PUT` e `DELETE` a `/clientes/1/existe` | 405 nos três casos, `Allow: GET`, JSON com `erro` preenchido, e o cliente 1 inalterado |
| FR3.1 | testes atuais da API e do cadastro | executo a suíte | os 30 testes atuais passam sem alteração |

## Non-Functional Requirements

- **NFR1 — Testes**: cada requisito de FR1 a FR3 tem pelo menos um teste automatizado, atual ou novo, e 100% dos testes passam. [intent-statement]
- **NFR2 — Sem dependências**: `package.json` continua sem nenhuma dependência. [código]
- **NFR3 — Dados fictícios**: código, testes e exemplos usam só nomes inventados e e-mails do domínio `example.com`. [desc] [código]

Desempenho, disponibilidade e escala não têm meta: o piloto roda localmente e nenhuma fonte pede uma.

## Constraints

- Todo o trabalho é feito somente na pasta do projeto. [desc]
- Dados somente em memória e escuta apenas em `127.0.0.1`, como hoje. [código]
- Nomes, comentários e mensagens em português, como no código atual. [código]

A verificação não expõe nada além do que a busca por id já mostra. Como não há controle de acesso, a API continua servindo só para uso local com dados fictícios.

## Assumptions

- **Parâmetros ignorados (FR1.4)**: segue o que `/clientes/total` já faz.
- **405 para outros métodos (FR2.1)**: segue o padrão das rotas atuais. A exceção de `HEAD` é a mesma já aceita no total de clientes.

## Out of Scope

- Verificar por e-mail ou por nome. [intent-statement]
- Verificar vários clientes de uma vez. [intent-statement]
- Mudar a busca de cliente que já existe. [intent-statement]

## Open Questions

None.
