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
| `GET /clientes/{id}/existe` | id no caminho | 200, `{"existe": true}` ou `{"existe": false}` | nenhum |

Formato do cliente: `{"id": 1, "nome": "Ana Fictícia", "email": "ana@example.com"}`.

Detalhes do contrato:

- Em `GET /clientes`, parâmetros diferentes de `email` são ignorados. Em `/clientes/total` e `/clientes/{id}/existe`, todos são ignorados, inclusive `email`.
- Na busca, o `+` do e-mail precisa chegar codificado como `%2B`.
- O `id` enviado no corpo é ignorado.
- Em `PUT`, um cliente inexistente responde 404 mesmo com corpo inválido.
- Um id que não é inteiro positivo, como `abc`, `0` ou `01`, é tratado como o de um cliente inexistente: 404 em `/clientes/{id}` e 200 com `{"existe": false}` em `/clientes/{id}/existe`.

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

### Situação atual de `/clientes/contagem-por-dominio`

O endpoint não existe. O caminho casa com o padrão de `/clientes/{id}`, e `contagem-por-dominio` é tratado como um id inválido. As respostas abaixo foram deduzidas da leitura do código, sem execução.

| Pedido | Resposta hoje |
|---|---|
| `GET`, `PUT` ou `DELETE` | 404, `Cliente não encontrado.` |
| Outros métodos | 405, com `Allow: GET, PUT, DELETE` |

`/clientes/total` não tem esse comportamento porque é reconhecido antes do padrão por id.

## APIs internas

`criarApi(cadastro = criarCadastro())` (`src/api.js`) devolve um servidor `node:http` que ainda não escuta em nenhuma porta.

`criarCadastro()` (`src/clientes.js`) devolve um cadastro vazio e independente:

| Operação | Retorno | `ErroCliente.tipo` possível |
|---|---|---|
| `criar(dados)` | cliente criado | `invalido`, `duplicado` |
| `listar()` | todos os clientes | nenhum |
| `contar()` | quantidade de clientes | nenhum |
| `existe(id)` | `true` ou `false` | nenhum |
| `buscar(id)` | cliente | `inexistente` |
| `buscarPorEmail(email)` | lista com um cliente ou vazia | `invalido` |
| `atualizar(id, dados)` | cliente atualizado | `inexistente`, `invalido`, `duplicado` |
| `excluir(id)` | nada | `inexistente` |

O id precisa ser um número: a API faz essa conversão antes de chamar o cadastro. Nenhuma operação agrupa ou conta clientes por domínio; as que expõem os e-mails são as que devolvem clientes, como `listar()`.

## APIs externas consumidas

Nenhuma.
