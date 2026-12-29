# Documentação das APIs

## API HTTP

Endereço: `http://127.0.0.1:{PORT}`, com porta padrão 3000. Não há autenticação, limite de pedidos nem versão no caminho. As respostas com corpo usam `application/json; charset=utf-8`.

| Método e caminho | Entrada | Sucesso | Erros previstos |
|---|---|---|---|
| `GET /clientes` | nenhuma | 200, lista de clientes | nenhum |
| `GET /clientes?email=...` | e-mail completo, uma única vez | 200, lista com um cliente ou vazia | 400 |
| `POST /clientes` | JSON com `nome` e `email` | 201, cliente criado | 400, 409, 413 |
| `GET /clientes/total` | nenhuma | 200, `{"total": 2}` | nenhum |
| `GET /clientes/{id}` | id no caminho | 200, cliente | 404 |
| `PUT /clientes/{id}` | JSON com `nome` e `email` | 200, cliente atualizado | 400, 404, 409, 413 |
| `DELETE /clientes/{id}` | id no caminho | 204, sem corpo | 404 |

Formato do cliente: `{"id": 1, "nome": "Ana Fictícia", "email": "ana@example.com"}`.

Detalhes do contrato:

- Em `GET /clientes`, parâmetros diferentes de `email` são ignorados. Em `GET /clientes/total`, todos são ignorados, inclusive `email`.
- Na busca, o `+` do e-mail precisa chegar codificado como `%2B`.
- O `id` enviado no corpo é ignorado.
- Em `PUT`, um cliente inexistente responde 404 mesmo com corpo inválido.
- Um id que não é inteiro positivo, como `abc`, `0` ou `01`, recebe a mesma resposta 404 de um cliente inexistente.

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

### Situação atual de `/clientes/{id}/existe`

O endpoint não existe. O padrão por id aceita um único segmento após `/clientes/`, então o caminho não é reconhecido. As respostas abaixo foram deduzidas da leitura do código, sem execução.

| Pedido | Resposta hoje |
|---|---|
| Qualquer método em `/clientes/{id}/existe`, com ou sem cliente | 404, `Caminho não encontrado.` |
| `GET /clientes/{id}` com cliente existente | 200, com os dados do cliente |
| `GET /clientes/{id}` sem cliente ou com id inválido | 404, `Cliente não encontrado.` |

## APIs internas

`criarApi(cadastro = criarCadastro())` (`src/api.js`) devolve um servidor `node:http` que ainda não escuta em nenhuma porta.

`criarCadastro()` (`src/clientes.js`) devolve um cadastro vazio e independente:

| Operação | Retorno | `ErroCliente.tipo` possível |
|---|---|---|
| `criar(dados)` | cliente criado | `invalido`, `duplicado` |
| `listar()` | todos os clientes | nenhum |
| `contar()` | quantidade de clientes | nenhum |
| `buscar(id)` | cliente | `inexistente` |
| `buscarPorEmail(email)` | lista com um cliente ou vazia | `invalido` |
| `atualizar(id, dados)` | cliente atualizado | `inexistente`, `invalido`, `duplicado` |
| `excluir(id)` | nada | `inexistente` |

Nenhuma operação pública responde com verdadeiro ou falso se um cliente existe. Pelo id, a única consulta é `buscar(id)`, que lança erro quando não encontra. O id precisa ser um número: a API faz essa conversão antes de chamar o cadastro.

## APIs externas consumidas

Nenhuma.
