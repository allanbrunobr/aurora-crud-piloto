# Perguntas — Análise de Requisitos

## Q1. [Dono do produto] Nomes repetidos

O cadastro permite dois clientes com o mesmo nome. Como a lista de nomes deve tratar esse caso? A resposta define se a quantidade de itens da lista é igual à quantidade de clientes.

- A. Um item por cliente: o nome aparece tantas vezes quantos forem os clientes com ele
- B. Sem repetição: cada nome aparece uma única vez
- X. Other (please specify)

[Answer]: A

## Q2. [Dono do produto] Ordem dos nomes

Em que ordem os nomes devem vir? A resposta define o que os testes conferem. A listagem completa de clientes, que já existe, segue a ordem de criação.

- A. Ordem de criação: a mesma da listagem completa
- B. Ordem alfabética
- C. Sem ordem garantida: quem usa a lista não pode depender da ordem
- X. Other (please specify)

[Answer]: A

## Q3. [Desenvolvedor] Formato da resposta

Qual deve ser o formato da resposta de `GET /clientes/nomes`? Mudar o formato depois quebraria quem já usa a consulta. Hoje a listagem completa devolve uma lista direta, e o total devolve um objeto com um campo.

- A. Lista direta de textos: `["Ana Fictícia", "Bruno Fictício"]`; com o cadastro vazio, `[]`
- B. Objeto com o campo nomes: `{"nomes": ["Ana Fictícia", "Bruno Fictício"]}`; com o cadastro vazio, `{"nomes": []}`
- C. Lista de objetos só com o nome: `[{"nome": "Ana Fictícia"}, {"nome": "Bruno Fictício"}]`; com o cadastro vazio, `[]`
- X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

- Nomes repetidos: um item por cliente; se dois clientes têm o mesmo nome, ele aparece duas vezes
- Ordem: a de criação dos clientes, a mesma da listagem completa
- Formato: `GET /clientes/nomes` devolve uma lista direta de textos, como `["Ana Fictícia", "Bruno Fictício"]`; com o cadastro vazio, `[]`

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
