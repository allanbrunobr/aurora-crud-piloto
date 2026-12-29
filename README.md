# Cadastro de clientes da Aurora Simulada

Projeto piloto com dados exclusivamente fictícios.

## Rotas de consulta

- `GET /clientes/total`: devolve a quantidade de clientes cadastrados, no formato `{"total": N}`.
- `GET /clientes/{id}/existe`: responde 200 com `{"existe": true}` quando o cliente existe e `{"existe": false}` quando não existe ou o id é inválido.
