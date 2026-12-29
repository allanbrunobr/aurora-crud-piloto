# API Documentation

## External API

API HTTP com JSON em UTF-8, em `http://127.0.0.1:<PORT>`. Não há autenticação, limite de requisições nem versão no caminho.

| Método e caminho | Corpo do pedido | Sucesso | Erros previstos |
|---|---|---|---|
| `GET /clientes` | nenhum | 200, lista de clientes | nenhum específico |
| `POST /clientes` | `{ nome, email }` | 201, cliente criado | 400, 409, 413 |
| `GET /clientes/{id}` | nenhum | 200, cliente | 404 |
| `PUT /clientes/{id}` | `{ nome, email }`, ambos obrigatórios | 200, cliente atualizado | 400, 404, 409, 413 |
| `DELETE /clientes/{id}` | nenhum | 204, sem corpo | 404 |

Origem: `src/api.js:47-78`.

### Data Contract

```json
{ "id": 1, "nome": "Ana Fictícia", "email": "ana@example.com" }
```

- `id`: inteiro positivo definido pelo sistema; ignorado quando enviado.
- `nome` e `email`: regras em `business-overview.md`.

### Paths and Query Strings

- O caminho é o trecho de `req.url` antes de `?`; a query string é descartada (`src/api.js:81`).
- Nenhuma operação lê parâmetros de consulta. `GET /clientes` com qualquer query string responde 200 com a lista completa.
- O caminho é comparado como recebido, sem decodificação. `/clientes/`, com barra final, responde 404 (`src/api.js:69-75`).
- Um id que não seja inteiro positivo responde 404 (`src/api.js:76-77`).

### Error Responses

Todo erro tem o corpo `{ "erro": "<mensagem>" }`.

| Status | Causa | Origem |
|---|---|---|
| 400 | JSON malformado ou dados inválidos | `src/api.js:43`, `src/clientes.js:13-29` |
| 404 | Caminho desconhecido ou cliente inexistente | `src/api.js:74`, `src/clientes.js:39` |
| 405 | Método não suportado; inclui o cabeçalho `Allow` | `src/api.js:82-86` |
| 409 | E-mail já usado por outro cliente | `src/clientes.js:48` |
| 413 | Corpo acima de 100 KB (102.400 bytes) | `src/api.js:36-38` |
| 500 | Falha inesperada, registrada em `console.error` | `src/api.js:96-98` |

Em `PUT`, a existência do cliente é verificada antes da leitura do corpo (`src/api.js:58-60`).

## Internal API

### `src/clientes.js`

| Símbolo | Contrato |
|---|---|
| `criarCadastro()` | Devolve um cadastro vazio e independente |
| `cadastro.criar(dados)` | Devolve o cliente criado; lança `invalido` ou `duplicado` |
| `cadastro.listar()` | Devolve todos os clientes na ordem de criação |
| `cadastro.buscar(id)` | Devolve o cliente do id; lança `inexistente` |
| `cadastro.atualizar(id, dados)` | Devolve o cliente atualizado; lança `inexistente`, `invalido` ou `duplicado` |
| `cadastro.excluir(id)` | Sem retorno; lança `inexistente` |
| `ErroCliente` | Erro com `tipo` `invalido`, `inexistente` ou `duplicado` |

### `src/api.js`

| Símbolo | Contrato |
|---|---|
| `criarApi(cadastro = criarCadastro())` | Devolve um servidor `node:http` ainda sem escutar em porta |
