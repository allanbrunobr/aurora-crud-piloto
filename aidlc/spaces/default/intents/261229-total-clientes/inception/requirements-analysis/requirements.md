# Requisitos — Total de Clientes da Aurora Simulada

Fontes:

- [desc]: o pedido original.
- [intent-statement]: o documento de intenção, `intent-statement.md`.
- [Q1] e [Q2]: as respostas de `requirements-analysis-questions.md`.
- [resumo]: detalhe proposto no resumo do mesmo arquivo e confirmado pelo dono do produto.
- [código]: comportamento atual, descrito em `business-overview.md`, `architecture.md` e `code-structure.md`.

## Intent Analysis

Hoje, para saber quantos clientes existem, é preciso listar todos e contar. A mudança permite consultar só a quantidade. [intent-statement]

O resultado está certo quando o total bate com a quantidade de clientes cadastrados, inclusive com o cadastro vazio e depois de criar ou excluir clientes, e 100% dos testes passam, os 25 atuais e os novos. [intent-statement] [código]

- **Tipo**: melhoria em código existente
- **Tamanho**: pequena; afeta a API HTTP (`src/api.js`) e o cadastro (`src/clientes.js`) [desc] [código]
- **Quem usa**: desenvolvedores que chamam a API local [intent-statement]

## Functional Requirements

### FR1 — Consultar o total de clientes

- **FR1.1**: `GET /clientes/total` responde 200 com um JSON que contém só o campo `total`, um número inteiro igual à quantidade de clientes cadastrados. [desc] [resumo]
- **FR1.2**: com o cadastro vazio, a resposta é `{"total": 0}`. [intent-statement] [resumo]
- **FR1.3**: o total reflete imediatamente cada criação e exclusão; atualizar um cliente não o altera. [intent-statement] [resumo]
- **FR1.4**: parâmetros no pedido são ignorados, inclusive `email`; a resposta é sempre o total geral. [Q2]

### FR2 — Recusar outros métodos

- **FR2.1**: qualquer método diferente de `GET` em `/clientes/total` responde 405, com o cabeçalho `Allow: GET` e um corpo JSON com uma mensagem em português no campo `erro`, como nos demais caminhos. [Q1] [código]

### FR3 — Preservar o comportamento atual

- **FR3.1**: `GET /clientes`, a busca por e-mail e as operações em `/clientes/{id}` continuam iguais. [resumo]
- **FR3.2**: outros ids inválidos, como em `GET /clientes/abc`, continuam respondendo 404. [resumo] [código]

### Critérios de aceite

| Requisito | Dado | Quando | Então |
|---|---|---|---|
| FR1.1 | três clientes cadastrados | envio `GET /clientes/total` | 200, corpo exatamente `{"total": 3}` |
| FR1.2 | cadastro vazio | envio `GET /clientes/total` | 200, corpo exatamente `{"total": 0}` |
| FR1.3 | três clientes cadastrados | excluo o cliente 1 e consulto o total | 200, `{"total": 2}`, mesmo que o maior id seja 3 |
| FR1.3 | dois clientes cadastrados | crio um cliente e consulto o total | 200, `{"total": 3}` |
| FR1.3 | dois clientes cadastrados | atualizo um deles e consulto o total | 200, `{"total": 2}` |
| FR1.4 | dois clientes, um deles `ana@example.com` | envio `GET /clientes/total?email=ana@example.com` | 200, `{"total": 2}` |
| FR2.1 | qualquer cadastro | envio `POST`, `PUT` e `DELETE` a `/clientes/total` | 405 nos três casos, `Allow: GET`, JSON com `erro` preenchido, e nenhum cliente alterado |
| FR3.1 | testes atuais da API e do cadastro | executo a suíte | os 25 testes atuais passam sem alteração |
| FR3.2 | qualquer cadastro | envio `GET /clientes/abc` | 404, JSON com `erro` preenchido |

## Non-Functional Requirements

- **NFR1 — Testes**: cada requisito de FR1 a FR3 tem pelo menos um teste automatizado, atual ou novo, e 100% dos testes passam. [intent-statement]
- **NFR2 — Sem dependências**: `package.json` continua sem nenhuma dependência. [código]
- **NFR3 — Dados fictícios**: código, testes e exemplos usam só nomes inventados e e-mails do domínio `example.com`. [desc] [código]

Desempenho, disponibilidade e escala não têm meta: o piloto roda localmente e nenhuma fonte pede uma.

## Constraints

- Dados somente em memória e escuta apenas em `127.0.0.1`, como hoje. [código]
- Nomes, comentários e mensagens em português, como no código atual. [código]

O total não expõe nada além do que a listagem já mostra. Como não há controle de acesso, a API continua servindo só para uso local com dados fictícios.

## Assumptions

None. Os detalhes propostos durante a etapa foram confirmados no resumo e aparecem como [resumo].

## Out of Scope

- Contagem filtrada, por e-mail ou por outro campo. [Q2]

## Open Questions

None.
