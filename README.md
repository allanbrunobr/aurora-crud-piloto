# Cadastro de clientes da Aurora Simulada

Projeto piloto com dados exclusivamente fictícios.

## Rotas de consulta

- `GET /clientes/total`: devolve a quantidade de clientes cadastrados, no formato `{"total": N}`.
- `GET /clientes/{id}/existe`: responde 200 com `{"existe": true}` quando o cliente existe e `{"existe": false}` quando não existe ou o id é inválido.
- `GET /clientes/contagem-por-dominio`: responde 200 com a quantidade de clientes por domínio de e-mail, em minúsculas, no formato `{dominio: quantidade}`.
