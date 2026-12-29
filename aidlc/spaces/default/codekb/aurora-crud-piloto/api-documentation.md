# Documentação das APIs

## API HTTP

Endereço: `http://127.0.0.1:{PORT}`, com porta padrão 3000. Não há autenticação, limite de pedidos nem versão no caminho. As respostas com corpo usam `application/json; charset=utf-8`.

| Método e caminho | Entrada | Sucesso | Erros previstos |
|---|---|---|---|
| `GET /clientes` | nenhuma | 200, lista de clientes | nenhum |
| `GET /clientes?email=...` | e-mail completo, uma única vez | 200, lista com um cliente ou vazia | 400 |
| `POST /clientes` | JSON com `nome` e `email` | 201, cliente criado | 400, 409, 413 |
| `GET /clientes/{id}` | id no caminho | 200, cliente | 404 |
| `PUT /clientes/{id}` | JSON com `nome` e `email` | 200, cliente atualizado | 400, 404, 409, 413 |
| `DELETE /clientes/{id}` | id no caminho | 204, sem corpo | 404 |

Formato do cliente: `{"id": 1, "nome": "Ana Fictícia", "email": "ana@example.com"}`.

Detalhes do contrato:

- Em `GET /clientes`, parâmetros diferentes de `email` são ignorados.
- Na busca, o `+` do e-mail precisa chegar codificado como `%2B`.
- O `id` enviado no corpo é ignorado.
- Em `PUT`, um cliente inexistente responde 404 mesmo com corpo inválido.

### Erros

Formato: `{"erro": "mensagem"}`.

| Status | Situação |
|---|---|
| 400 | Dados, JSON ou parâmetro `email` inválidos |
| 404 | Cliente ou caminho inexistente |
| 405 | Método não suportado no caminho; inclui o cabeçalho `Allow` |
| 409 | E-mail de outro cliente |
| 413 | Corpo acima de 100 KB |
| 500 | Falha inesperada, registrada no console |

### Situação atual de `/clientes/total`

Não existe endpoint de contagem. O caminho é atendido como `/clientes/{id}`, com um id que nenhum cliente possui.

| Pedido | Resposta hoje |
|---|---|
| `GET`, `PUT` ou `DELETE /clientes/total` | 404, `Cliente não encontrado.` |
| Outros métodos em `/clientes/total` | 405, `Allow: GET, PUT, DELETE` |
| `GET /clientes/total?x=1` | Igual a `GET /clientes/total` |
| Qualquer método em `/clientes/total/` | 404, `Caminho não encontrado.` |

## APIs internas

`criarApi(cadastro = criarCadastro())` (`src/api.js`) devolve um servidor `node:http` que ainda não escuta em nenhuma porta.

`criarCadastro()` (`src/clientes.js`) devolve um cadastro vazio e independente:

| Operação | Retorno | `ErroCliente.tipo` possível |
|---|---|---|
| `criar(dados)` | cliente criado | `invalido`, `duplicado` |
| `listar()` | todos os clientes | nenhum |
| `buscar(id)` | cliente | `inexistente` |
| `buscarPorEmail(email)` | lista com um cliente ou vazia | `invalido` |
| `atualizar(id, dados)` | cliente atualizado | `inexistente`, `invalido`, `duplicado` |
| `excluir(id)` | nada | `inexistente` |

Para contar clientes, a única opção pública hoje é `listar().length`, que copia todos os registros. O `Map` interno conhece seu tamanho, mas não o expõe.

## APIs externas consumidas

Nenhuma.
