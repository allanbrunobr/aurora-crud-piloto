# Documentação das APIs

## API HTTP

Endereço: `http://127.0.0.1:{PORT}`, com porta padrão 3000. Não há autenticação, limite de pedidos nem versão no caminho. As respostas com corpo usam `application/json; charset=utf-8`.

São 8 operações; `GET /clientes` ocupa duas linhas, sem e com o filtro por e-mail.

| Método e caminho | Entrada | Sucesso | Erros previstos |
|---|---|---|---|
| `GET /clientes` | nenhuma | 200, lista de clientes | nenhum |
| `GET /clientes?email=...` | e-mail completo, uma única vez | 200, lista com um cliente ou vazia | 400 |
| `POST /clientes` | JSON com `nome` e `email` | 201, cliente criado | 400, 409, 413 |
| `GET /clientes/total` | nenhuma | 200, `{"total": 2}` | nenhum |
| `GET /clientes/contagem-por-dominio` | nenhuma | 200, `{"example.com": 2, "example.org": 1}` | nenhum |
| `GET /clientes/{id}` | id no caminho | 200, cliente | 404 |
| `PUT /clientes/{id}` | JSON com `nome` e `email` | 200, cliente atualizado | 400, 404, 409, 413 |
| `DELETE /clientes/{id}` | id no caminho | 204, sem corpo | 404 |
| `GET /clientes/{id}/existe` | id no caminho | 200, `{"existe": true}` ou `{"existe": false}` | nenhum |

Formato do cliente: `{"id": 1, "nome": "Ana Fictícia", "email": "ana@example.com"}`.

Detalhes do contrato:

- `GET /clientes` devolve os clientes em ordem de criação, ou `[]` com o cadastro vazio.
- Em `GET /clientes`, parâmetros diferentes de `email` são ignorados. Em `/clientes/total`, `/clientes/contagem-por-dominio` e `/clientes/{id}/existe`, todos são ignorados, inclusive `email`.
- Em `/clientes/contagem-por-dominio`, os domínios vêm em minúsculas e o cadastro vazio resulta em `{}`. A ordem dos domínios não faz parte do contrato.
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

### Situação atual de `/clientes/nomes`

O endpoint não existe. O caminho casa com o padrão de `/clientes/{id}`, e `nomes` é tratado como um id inválido. As respostas abaixo foram deduzidas da leitura do código, sem execução.

| Pedido | Resposta hoje |
|---|---|
| `GET`, `PUT` ou `DELETE` | 404, `Cliente não encontrado.` |
| Outros métodos | 405, com `Allow: GET, PUT, DELETE` |

`/clientes/total` e `/clientes/contagem-por-dominio` não têm esse comportamento porque são reconhecidos antes do padrão por id.

## APIs internas

`criarApi(cadastro = criarCadastro())` (`src/api.js`) devolve um servidor `node:http` que ainda não escuta em nenhuma porta.

`criarCadastro()` (`src/clientes.js`) devolve um cadastro vazio e independente, com 9 operações:

| Operação | Retorno | `ErroCliente.tipo` possível |
|---|---|---|
| `criar(dados)` | cliente criado | `invalido`, `duplicado` |
| `listar()` | todos os clientes, em ordem de criação | nenhum |
| `contar()` | quantidade de clientes | nenhum |
| `contarPorDominio()` | objeto com a quantidade de clientes por domínio | nenhum |
| `existe(id)` | `true` ou `false` | nenhum |
| `buscar(id)` | cliente | `inexistente` |
| `buscarPorEmail(email)` | lista com um cliente ou vazia | `invalido` |
| `atualizar(id, dados)` | cliente atualizado | `inexistente`, `invalido`, `duplicado` |
| `excluir(id)` | nada | `inexistente` |

O id precisa ser um número: a API faz essa conversão antes de chamar o cadastro. Nenhuma operação devolve só os nomes; as que os expõem são as que devolvem clientes completos, como `listar()`.

## APIs externas consumidas

Nenhuma.
