# Code Structure

## Package Organization

Um único pacote npm, sem workspaces, com módulos ES (`"type": "module"`).

```text
package.json          manifesto e scripts
README.md             descrição curta do projeto
src/
  index.js            ponto de entrada
  api.js              transporte HTTP
  clientes.js         regras e armazenamento em memória
test/
  api.test.js         testes por HTTP
  clientes.test.js    testes diretos do cadastro
  index.test.js       teste de inicialização do processo
```

## File Classification

| Arquivo | Categoria |
|---|---|
| `src/index.js` | Configuration |
| `src/api.js` | Controller/Handler |
| `src/clientes.js` | Service/UseCase e Repository/DAO |
| `test/*.test.js` | Test |

As responsabilidades estão em `component-inventory.md`.

## Code Patterns

- **Fábricas com estado em closure**: `criarCadastro` e `criarApi` devolvem objetos prontos, sem classes de serviço (`src/clientes.js:32`, `src/api.js:103`).
- **Tabela de rotas por método**: cada caminho devolve um objeto `{ GET, POST, ... }`; o cabeçalho `Allow` do 405 sai das chaves desse objeto (`src/api.js:47-67`, `:82-86`).
- **Erros tipados**: `ErroCliente` para o domínio e `ErroHttp` para o transporte, tratados em um só ponto (`src/api.js:90-100`).
- **Validação centralizada**: `validarDados` atende criação e atualização (`src/clientes.js:13-29`).

## Conventions

- Identificadores, mensagens, comentários e nomes de teste em português.
- Constantes em `UPPER_SNAKE_CASE`; funções em camelCase, em geral com verbo no infinitivo (exceções: `rotasDaColecao` e `rotasDoCliente`).
- Módulos nativos importados com o prefixo `node:`.
- Aspas simples, ponto e vírgula e recuo de dois espaços, sem ferramenta que imponha esse estilo.

## E-mail Handling

| Etapa | Onde | Comportamento |
|---|---|---|
| Validação | `src/clientes.js:2`, `:23-26` | Exige texto, aplica `trim()` e testa `FORMATO_EMAIL` |
| Armazenamento | `src/clientes.js:58`, `:76` | Mantém a caixa original, sem espaços nas pontas |
| Comparação | `src/clientes.js:44-51` | `toLowerCase()` dos dois lados, percorrendo todos os clientes |

A comparação está em `exigirEmailLivre`, função interna ao cadastro. Ela lança erro quando encontra repetição e não devolve o cliente. O cadastro não expõe operação de consulta por e-mail.
