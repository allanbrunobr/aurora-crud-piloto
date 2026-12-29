# Requisitos — Contagem de Clientes por Domínio de E-mail

## Fontes

- **Pedido original**: descrição inicial do trabalho.
- **Respostas**: `requirements-analysis-questions.md`, Q1 e Q2.
- **Intenção**: `intent-statement.md`.
- **Base de código**: `business-overview.md`, `architecture.md` e `code-structure.md`.

## Análise da intenção

Quem usa o cadastro precisa saber quantos clientes há em cada domínio de e-mail sem listar todos e contar por fora. O trabalho também dá continuidade ao piloto. (Intenção)

- **Tipo**: funcionalidade nova em código existente.
- **Tamanho**: mínimo; uma consulta a mais na API, apoiada no cadastro em memória.

## Requisitos funcionais

### FR1. Consultar a contagem por domínio

O sistema deve informar, em uma única consulta, quantos clientes cadastrados há em cada domínio de e-mail.

| ID | Requisito | Origem |
|---|---|---|
| FR1.1 | `GET /clientes/contagem-por-dominio` responde 200 com um objeto JSON em que cada chave é um domínio e cada valor é a quantidade de clientes, no formato `{dominio: quantidade}`. | Pedido original |
| FR1.2 | Sem clientes cadastrados, a resposta é 200 com o objeto vazio `{}`. | Intenção (contagem certa com o cadastro vazio); Pedido original (formato) |
| FR1.3 | A contagem reflete o cadastro no momento da consulta, inclusive depois de criar, atualizar ou excluir clientes. Um domínio que fica sem clientes não aparece na resposta. | Intenção (medida de sucesso) |

### FR2. Identificar o domínio

| ID | Requisito | Origem |
|---|---|---|
| FR2.1 | O domínio é tudo o que vem depois do `@`. Subdomínios são contados em separado do domínio principal. | Q1 |
| FR2.2 | Maiúsculas e minúsculas não diferenciam domínios, e o domínio aparece em minúsculas na resposta. | Q2 |

### Critérios de aceitação

| Requisito | Dado | Quando | Então |
|---|---|---|---|
| FR1.1 | `ana@example.com`, `bia@example.com` e `caio@example.org` cadastrados | a contagem é consultada | 200 com `{"example.com": 2, "example.org": 1}` |
| FR1.2 | nenhum cliente cadastrado | a contagem é consultada | 200 com `{}` |
| FR1.3 (criar) | só `ana@example.com` cadastrado | `bia@example.com` é criado e a contagem é consultada | 200 com `{"example.com": 2}` |
| FR1.3 (atualizar) | só `ana@example.com` cadastrado | o e-mail passa a `ana@example.org` e a contagem é consultada | 200 com `{"example.org": 1}` |
| FR1.3 (excluir) | só `ana@example.com` cadastrado | o cliente é excluído e a contagem é consultada | 200 com `{}` |
| FR2.1 | `ana@example.com` e `bia@vendas.example.com` cadastrados | a contagem é consultada | 200 com `{"example.com": 1, "vendas.example.com": 1}` |
| FR2.2 | `ana@Example.com` e `bia@example.com` cadastrados | a contagem é consultada | 200 com `{"example.com": 2}` |

## Requisitos não funcionais

| ID | Requisito | Como verificar | Origem |
|---|---|---|---|
| NFR1 | Cada requisito funcional tem ao menos um teste automatizado, e todos os testes, atuais e novos, passam. | `npm test` termina sem falhas | Intenção (medida de sucesso) |
| NFR2 | As consultas e operações que já existem mantêm o comportamento atual; o e-mail continua guardado e devolvido como foi escrito. | Os testes atuais passam sem alteração | Intenção (fora desta versão: mudar consultas existentes); `business-overview.md` |

Não há meta de desempenho, disponibilidade ou escala: o pedido é uma prova de conceito mínima com dados em memória.

## Restrições

- Usar só dados fictícios. (Pedido original)
- Trabalhar somente na pasta do projeto. (Pedido original)
- O caminho novo precisa ser reconhecido antes do padrão `/clientes/{id}`; caso contrário, `contagem-por-dominio` seria tratado como um id inválido e responderia 404. (`architecture.md`)

## Premissas

- **Outros métodos no caminho novo** respondem 405 com o cabeçalho `Allow: GET`, porque a API já faz isso em todos os caminhos. (`code-structure.md`)
- **A ordem dos domínios na resposta não é garantida**, porque o pedido não define uma ordem.
- **A consulta não exige autenticação**, como as demais. A API só escuta em `127.0.0.1`, e a resposta traz domínios e quantidades, sem nome nem e-mail completo. (`architecture.md`, `business-overview.md`)

## Fora do escopo

- Consultar a contagem de um único domínio. (Intenção)
- Listar os clientes de cada domínio. (Intenção)
- Mudar as consultas que já existem. (Intenção)

## Questões em aberto

Nenhuma.
