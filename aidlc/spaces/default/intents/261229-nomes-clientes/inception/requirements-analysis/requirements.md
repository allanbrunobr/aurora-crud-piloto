# Requisitos — Lista de Nomes dos Clientes

## Fontes

- **Pedido original**: descrição inicial do trabalho.
- **Respostas**: `requirements-analysis-questions.md`, Q1 a Q3.
- **Intenção**: `intent-statement.md`.
- **Base de código**: `business-overview.md`, `architecture.md` e `code-structure.md`.

## Análise da intenção

Quem usa o cadastro precisa ver os nomes dos clientes sem receber os demais dados, como o e-mail. O trabalho também dá continuidade ao piloto. (Intenção)

- **Tipo**: funcionalidade nova em código existente.
- **Tamanho**: mínimo; uma consulta a mais na API, apoiada no cadastro em memória.

## Requisitos funcionais

### FR1. Listar os nomes dos clientes

O sistema deve informar, em uma única consulta, os nomes de todos os clientes cadastrados.

| ID | Requisito | Origem |
|---|---|---|
| FR1.1 | `GET /clientes/nomes` responde 200 com uma lista JSON de textos, só com os nomes, sem `id` nem e-mail. | Pedido original; Q3 |
| FR1.2 | Sem clientes cadastrados, a resposta é 200 com a lista vazia `[]`. | Q3; Intenção (medida de sucesso) |
| FR1.3 | A lista tem um item por cliente. Um nome usado por mais de um cliente aparece uma vez para cada um. | Q1 |
| FR1.4 | Os nomes seguem a ordem de criação dos clientes, a mesma de `GET /clientes`. Atualizar um cliente não muda a posição dele. | Q2; `business-overview.md` |
| FR1.5 | A lista reflete o cadastro no momento da consulta, inclusive depois de criar, atualizar ou excluir clientes. | Intenção (medida de sucesso) |
| FR1.6 | Qualquer outro método em `/clientes/nomes` responde 405 com o cabeçalho `Allow: GET`, como nos demais caminhos só de consulta. | `code-structure.md` |

### FR2. Explicar o uso

| ID | Requisito | Origem |
|---|---|---|
| FR2.1 | O `README.md` lista `GET /clientes/nomes` nas rotas de consulta e informa o formato da resposta, a ordem e o tratamento de nomes repetidos. | Intenção (medida de sucesso) |

### Critérios de aceitação

| Requisito | Dado | Quando | Então |
|---|---|---|---|
| FR1.1 | `Ana Fictícia` e `Bruno Fictício` cadastrados, nessa ordem | os nomes são consultados | 200 com `["Ana Fictícia", "Bruno Fictício"]` |
| FR1.2 | nenhum cliente cadastrado | os nomes são consultados | 200 com `[]` |
| FR1.3 | dois clientes chamados `Ana Fictícia`, com e-mails diferentes | os nomes são consultados | 200 com `["Ana Fictícia", "Ana Fictícia"]` |
| FR1.4 | `Bruno Fictício` criado antes de `Ana Fictícia` | os nomes são consultados | 200 com `["Bruno Fictício", "Ana Fictícia"]` |
| FR1.5 (criar) | só `Ana Fictícia` cadastrada | `Bruno Fictício` é criado e os nomes são consultados | 200 com `["Ana Fictícia", "Bruno Fictício"]` |
| FR1.4 e FR1.5 (atualizar) | `Ana Fictícia` e `Bruno Fictício` cadastrados, nessa ordem | o nome da primeira passa a `Zoe Fictícia` e os nomes são consultados | 200 com `["Zoe Fictícia", "Bruno Fictício"]` |
| FR1.5 (excluir) | `Ana Fictícia` e `Bruno Fictício` cadastrados, nessa ordem | a primeira é excluída e os nomes são consultados | 200 com `["Bruno Fictício"]` |
| FR1.6 | a API em execução | `POST /clientes/nomes` é chamado | 405 com o cabeçalho `Allow: GET` |
| FR2.1 | o `README.md` do projeto | a seção de rotas de consulta é lida | `GET /clientes/nomes` está listada com formato, ordem e nomes repetidos |

## Requisitos não funcionais

| ID | Requisito | Como verificar | Origem |
|---|---|---|---|
| NFR1 | Cada requisito de FR1 tem ao menos um teste automatizado, e todos os testes, atuais e novos, passam. | `npm test` termina sem falhas, e cada ID de FR1.1 a FR1.6 está associado a um teste na rastreabilidade de Build and Test | Intenção (medida de sucesso) |
| NFR2 | As consultas e operações que já existem mantêm o comportamento atual. | Os testes atuais passam sem alteração | Intenção (fora desta versão) |

Não há meta de desempenho, disponibilidade ou escala: o pedido é uma prova de conceito mínima com dados em memória.

## Restrições

- Usar só dados fictícios. (Pedido original)
- Trabalhar somente na pasta do projeto. (Pedido original)
- O caminho novo precisa ser reconhecido antes do padrão `/clientes/{id}`; caso contrário, `nomes` seria tratado como um id inválido e responderia 404. (`architecture.md`)

## Premissas

- **Os nomes saem como estão guardados**, sem os espaços das pontas, que o cadastro já remove. (`business-overview.md`)
- **A consulta não exige autenticação**, como as demais. A API só escuta em `127.0.0.1`, e os dados são fictícios. (`architecture.md`, `business-overview.md`)

## Fora do escopo

- Filtrar ou buscar por nome. (Intenção)
- Dividir a lista em páginas. (Intenção)
- Mudar as consultas que já existem. (Intenção)

## Questões em aberto

Nenhuma.
