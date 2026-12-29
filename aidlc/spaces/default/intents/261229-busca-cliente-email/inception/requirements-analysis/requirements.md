# Requisitos — Busca de Clientes por E-mail da Aurora Simulada

Fontes:

- [desc]: o pedido original.
- [intent-statement]: o documento de intenção, `intent-statement.md`.
- [Q1] e [Q2]: as respostas de `requirements-analysis-questions.md`.
- [resumo]: detalhe proposto no resumo do mesmo arquivo e confirmado pelo dono do produto.
- [código]: comportamento atual, descrito em `business-overview.md`, `architecture.md` e `code-structure.md`.

## Intent Analysis

Hoje, para achar um cliente pelo e-mail, é preciso listar todos e procurar na lista. A mudança permite informar um e-mail completo e receber só o cliente que o tem. [intent-statement]

O resultado está certo quando a busca encontra o cliente com o e-mail escrito em maiúsculas ou em minúsculas e 100% dos testes passam, os 16 atuais e os novos. [intent-statement]

- **Tipo**: melhoria em código existente
- **Tamanho**: pequena; afeta a API HTTP (`src/api.js`) e o cadastro (`src/clientes.js`) [código]
- **Quem usa**: desenvolvedores que chamam a API local [intent-statement]

## Functional Requirements

### FR1 — Buscar cliente por e-mail

- **FR1.1**: `GET /clientes?email=<e-mail>` com o e-mail de um cliente cadastrado responde 200 com uma lista que contém somente esse cliente, com `id`, `nome` e `email`. [desc] [Q1]
- **FR1.2**: a comparação usa o e-mail completo e não diferencia maiúsculas de minúsculas. O `email` devolvido mantém a grafia do cadastro. [desc] [código]
- **FR1.3**: quando nenhum cliente tem o e-mail informado, a resposta é 200 com lista vazia. [Q1]
- **FR1.4**: espaços nas pontas do e-mail buscado são removidos antes da validação e da comparação. [resumo]
- **FR1.5**: o valor de `email` segue a codificação usual de endereços: `%2B` representa `+`, e um `+` sem codificação representa um espaço. [resumo]

### FR2 — Recusar buscas incorretas

- **FR2.1**: `email` vazio, só com espaços ou fora do formato `parte@dominio.algo` responde 400. O formato aceito é o mesmo já exigido ao criar um cliente. [Q2] [código]
- **FR2.2**: `email` informado mais de uma vez no mesmo pedido responde 400. [resumo]
- **FR2.3**: essas respostas trazem um corpo JSON com uma mensagem em português no campo `erro`, como os demais erros da API. [Q2] [código]

### FR3 — Preservar a listagem atual

- **FR3.1**: `GET /clientes` sem o parâmetro `email` continua respondendo 200 com todos os clientes. [Q2]
- **FR3.2**: parâmetros diferentes de `email` continuam ignorados, com ou sem a busca. [resumo] [código]

### Critérios de aceite

Em todos os casos, o cadastro tem dois clientes: 1, `Ana.Ficticia@example.com`, e 2, `bia+teste@example.com`.

| Requisito | Quando | Então |
|---|---|---|
| FR1.1 | busco `Ana.Ficticia@example.com` | 200, lista só com o cliente 1 |
| FR1.2 | busco `ANA.FICTICIA@EXAMPLE.COM` e depois `ana.ficticia@example.com` | 200 nos dois casos, lista só com o cliente 1 e `email` igual a `Ana.Ficticia@example.com` |
| FR1.2 | busco `ficticia@example.com`, que é só parte do e-mail | 200, lista vazia |
| FR1.3 | busco `ninguem@example.com` | 200, lista vazia |
| FR1.4 | busco `%20ana.ficticia@example.com%20` | 200, lista só com o cliente 1 |
| FR1.5 | busco `bia%2Bteste@example.com` | 200, lista só com o cliente 2 |
| FR1.5, FR2.1 | busco `bia+teste@example.com`, sem codificar o `+` | 400, porque o valor recebido contém um espaço |
| FR2.1, FR2.3 | envio `?email=`, `?email=%20` e `?email=ana` | 400 nos três casos, JSON com `erro` preenchido |
| FR2.2, FR2.3 | envio `?email=ana.ficticia@example.com&email=ninguem@example.com` | 400, JSON com `erro` preenchido |
| FR3.1 | envio `GET /clientes` | 200, lista com os dois clientes |
| FR3.2 | envio `?nome=Ana` | 200, lista com os dois clientes |
| FR3.2 | envio `?nome=Ana&email=ninguem@example.com` | 200, lista vazia |

## Non-Functional Requirements

- **NFR1 — Testes**: cada requisito de FR1 a FR3 tem pelo menos um teste automatizado, e 100% dos testes passam, os 16 atuais e os novos. [intent-statement]
- **NFR2 — Sem dependências**: `package.json` continua sem nenhuma dependência. [código]
- **NFR3 — Dados fictícios**: código, testes e exemplos usam só nomes inventados e e-mails do domínio `example.com`. [desc]

Desempenho, disponibilidade e escala não têm meta: o piloto roda localmente e nenhuma fonte pede uma.

## Constraints

- Trabalho somente nesta pasta e textos em português. [desc]
- Dados somente em memória e escuta apenas em `127.0.0.1`, como hoje. [código]

A busca não expõe nada além do que a listagem já mostra. Como não há controle de acesso, a API continua servindo só para uso local com dados fictícios.

## Assumptions

None. Os detalhes propostos durante a etapa foram confirmados no resumo e aparecem como [resumo].

## Out of Scope

- Busca por parte do e-mail, por exemplo só o domínio. [intent-statement]
- Busca por nome ou por outros campos. [intent-statement]
- Dividir em páginas ou ordenar a lista. [intent-statement]

## Open Questions

None.
