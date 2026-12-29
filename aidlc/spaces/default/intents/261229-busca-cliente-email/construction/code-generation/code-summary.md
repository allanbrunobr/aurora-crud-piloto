# Resumo do Código — Busca de Clientes por E-mail da Aurora Simulada

## O que foi feito

`GET /clientes?email=<e-mail>` devolve uma lista com o cliente que tem aquele e-mail completo, ou uma lista vazia. Sem o parâmetro `email`, a listagem continua como era.

## Arquivos

| Arquivo | Mudança |
|---|---|
| `src/clientes.js` | nova operação `buscarPorEmail`; funções internas `validarEmail` e `encontrarPorEmail`, usadas também pelo cadastro |
| `src/api.js` | `GET /clientes` lê o parâmetro `email`; funções internas `lerParametros` e `listarOuBuscar` |
| `test/clientes.test.js` | 2 testes novos |
| `test/api.test.js` | 7 testes novos |

Nenhum arquivo foi criado fora da pasta de registro. `package.json` não mudou e continua sem dependências. Os 16 testes anteriores não foram editados.

## Respostas da busca

| Pedido | Resposta |
|---|---|
| e-mail de um cliente, em qualquer caixa | 200, lista com esse cliente |
| e-mail que ninguém tem | 200, lista vazia |
| `email` vazio, só com espaços ou fora do formato | 400 com `erro` |
| `email` informado mais de uma vez | 400 com `erro` |
| sem `email`, com ou sem outros parâmetros | 200, todos os clientes |

Um `+` no e-mail precisa ser enviado como `%2B`; sem codificar, ele chega como espaço e a busca responde 400.

## Decisões de implementação

- **Mesma regra para cadastrar e buscar**: `validarEmail` atende os dois casos, cada um com a própria mensagem.
- **Mesma comparação para buscar e bloquear repetidos**: `exigirEmailLivre` passou a usar `encontrarPorEmail`. O resultado é igual ao anterior porque o cadastro nunca guarda dois clientes com o mesmo e-mail.
- **Presença do parâmetro, não o valor**: a API conta quantas vezes `email` aparece. Por isso `?email=` é recusado, em vez de listar todos.

## Testes

`M5_LEVE=1 node --test`: 25 testes, 25 passaram, nenhum pulado. Antes da mudança eram 16, todos passando.

Todos os 12 casos da tabela de critérios de aceite têm teste. A cobertura de linhas não foi medida, porque não há meta para ela.

Testes escritos e não executados: nenhum.

Comportamentos previstos no plano e sem teste próprio:

- `email` é ignorado fora de `GET /clientes`, por exemplo em `POST /clientes?email=ana`.
- `email` repetido com valores iguais responde 400. O teste existente usa valores diferentes.

## Diferenças em relação ao plano

Nenhuma.
