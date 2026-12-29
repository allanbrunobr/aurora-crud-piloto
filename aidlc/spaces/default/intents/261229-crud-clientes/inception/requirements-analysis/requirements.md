# Requisitos — Cadastro de Clientes da Aurora Simulada

Fontes: o pedido original [desc], o documento de intenção `intent-statement.md` [intent-statement] e as respostas de `requirements-analysis-questions.md` [Q1] a [Q4]. O que não veio de nenhuma delas está marcado como [assumption] e explicado em **Assumptions**.

## Intent Analysis

O objetivo é percorrer, do início ao fim, um projeto pequeno e fictício de desenvolvimento guiado por IA. O produto é uma API que permite criar, consultar, atualizar e excluir clientes fictícios. [intent-statement]

O resultado está certo quando as 4 operações funcionam e 100% dos testes automatizados passam. [intent-statement]

- **Tipo**: funcionalidade nova, projeto novo
- **Tamanho**: um único componente, complexidade simples
- **Quem usa**: quem chama a API; outros desenvolvedores leem ou usam o resultado

## Functional Requirements

Um cliente tem três campos: `id`, `nome` e `email`. [desc]

### FR1 — Criar cliente

- **FR1.1**: `POST /clientes` com nome e email válidos cria o cliente e responde 201 com `id`, `nome` e `email`. [desc] [assumption: A1]
- **FR1.2**: a API gera o `id` como número sequencial, começando em 1 e somando 1 a cada cliente criado. [Q2]
- **FR1.3**: um `id` enviado no corpo da criação é ignorado; o cliente recebe o `id` gerado pela API. [Q2]

### FR2 — Consultar clientes

- **FR2.1**: `GET /clientes` responde 200 com a lista de todos os clientes; sem clientes, a lista é vazia. [desc] [Q4] [assumption: A1]
- **FR2.2**: `GET /clientes/:id` de um cliente existente responde 200 com os dados dele. [desc] [Q4] [assumption: A1]

### FR3 — Atualizar cliente

- **FR3.1**: `PUT /clientes/:id` com nome e email válidos substitui os dois campos, mantém o `id` e responde 200 com o cliente atualizado. [Q3] [assumption: A1]
- **FR3.2**: `PUT` sem nome ou sem email é recusado como dados inválidos (FR5.1), e o cliente não muda. [Q3]

### FR4 — Excluir cliente

- **FR4.1**: `DELETE /clientes/:id` de um cliente existente o remove e responde 204 sem corpo; uma consulta seguinte ao mesmo `id` responde 404. [desc] [assumption: A1]

### FR5 — Recusar pedidos incorretos

- **FR5.1**: criar ou atualizar com dados inválidos responde 400, e nada é gravado. [Q4] [assumption: A1, A2]
- **FR5.2**: consultar por id, atualizar ou excluir um cliente inexistente responde 404. [Q4] [assumption: A1]
- **FR5.3**: criar ou atualizar com o email de outro cliente responde 409, sem diferenciar maiúsculas de minúsculas, e nada é gravado. Atualizar um cliente mantendo o próprio email é aceito. [Q1]
- **FR5.4**: toda resposta de erro traz um corpo JSON com uma mensagem em português no campo `erro`. [assumption: A3]

### Critérios de aceite

| Requisito | Dado | Quando | Então |
|---|---|---|---|
| FR1.1, FR1.2 | cadastro vazio | crio "Ana Fictícia", `ana@example.com` | 201, `id` 1 |
| FR1.3 | cadastro vazio | crio um cliente enviando `id` 99 | 201, `id` 1 |
| FR2.1 | dois clientes cadastrados | listo os clientes | 200, lista com os dois |
| FR2.2 | cliente 1 existe | consulto o cliente 1 | 200, dados do cliente 1 |
| FR3.1 | cliente 1 existe | envio `PUT` com novo nome e novo email | 200, os dois campos trocados, `id` 1 |
| FR3.2 | cliente 1 existe | envio `PUT` só com o nome | 400, cliente 1 sem mudança |
| FR4.1 | cliente 1 existe | excluo e depois consulto o cliente 1 | 204, depois 404 |
| FR5.1 | cadastro vazio | crio um cliente sem email | 400, lista continua vazia |
| FR5.2 | cliente 999 não existe | consulto, atualizo com dados válidos ou excluo o 999 | 404 nos três casos |
| FR5.3 | `ana@example.com` já cadastrado | crio outro cliente com `ANA@example.com` | 409, nenhum cliente novo |
| FR5.3 | clientes 1 e 2 existem | atualizo o 2 com o email do 1 | 409, cliente 2 sem mudança |
| FR5.4 | qualquer erro acima | leio a resposta | JSON com `erro` preenchido |

## Non-Functional Requirements

- **NFR1 — Sem dependências**: o projeto roda só com o que vem no Node.js; `package.json` não declara nenhuma dependência, nem de desenvolvimento. [desc]
- **NFR2 — Testes**: os testes usam `node:test`, rodam com um único comando e 100% deles passam. [desc] [intent-statement]
- **NFR3 — Cobertura mínima dos testes**: há pelo menos um teste para cada célula "sim" abaixo. [Q4]

| Operação | Sucesso | Dados inválidos | Cliente inexistente |
|---|---|---|---|
| Criar | sim | sim | não se aplica |
| Consultar: listar | sim | não se aplica | não se aplica |
| Consultar: por id | sim | não se aplica (A4) | sim |
| Atualizar | sim | sim | sim |
| Excluir | sim | não se aplica (A4) | sim |

- **NFR4 — Dados fictícios**: código, testes e exemplos usam só nomes inventados e emails do domínio reservado `example.com`. [desc] [intent-statement] [assumption: A5]

Desempenho, disponibilidade e escala não têm meta: o piloto roda localmente e nenhuma fonte pede uma.

## Constraints

- Node.js, sem dependências externas. [desc]
- Dados somente em memória. [desc]
- Trabalho somente nesta pasta, textos em português e parada para aprovação ao final de cada etapa. [desc]

## Assumptions

Estes detalhes não foram perguntados nem confirmados; são o padrão mais comum para uma API deste tamanho.

- **A1 — Endereços e códigos de resposta**: caminho `/clientes` e códigos 200, 201, 204, 400 e 404. Só o 409 foi confirmado [Q1]. Motivo: é a convenção usual de APIs HTTP.
- **A2 — O que são dados inválidos**: corpo que não é um objeto JSON válido; `nome` ausente, que não é texto ou só com espaços; `email` ausente, que não é texto ou fora do formato `parte@dominio.algo`. Motivo: é o mínimo para aceitar só clientes com nome e email utilizáveis.
- **A3 — Formato do erro**: JSON com o campo `erro`. Motivo: quem chama precisa saber por que o pedido foi recusado.
- **A4 — `id` que não é número inteiro positivo no endereço** (por exemplo `/clientes/abc`): tratado como cliente inexistente, 404. Motivo: nenhum cliente pode ter esse `id`.
- **A5 — Domínio dos emails de exemplo**: `example.com`. Motivo: é reservado para exemplos e não pertence a pessoas reais.
- **A6 — `id` de cliente excluído não é reutilizado**. Motivo: evita que um `id` antigo passe a apontar para outra pessoa.

## Out of Scope

- Login e controle de acesso. [intent-statement]
- Guardar os dados depois que o serviço é desligado. [intent-statement]
- Tela para o usuário e publicação em servidor. [intent-statement]
- Atualização parcial (PATCH). [Q3]

Como não há controle de acesso, quem alcança a API pode ler e alterar tudo; por isso ela serve só para uso local com dados fictícios.

## Open Questions

None.
