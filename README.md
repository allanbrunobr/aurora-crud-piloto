# Cadastro de clientes da Aurora Simulada

Projeto piloto com dados exclusivamente fictícios.

## Rotas de consulta

- `GET /clientes/total`: devolve a quantidade de clientes cadastrados, no formato `{"total": N}`.
- `GET /clientes/{id}/existe`: responde 200 com `{"existe": true}` quando o cliente existe e `{"existe": false}` quando não existe ou o id é inválido.
- `GET /clientes/contagem-por-dominio`: responde 200 com a quantidade de clientes por domínio de e-mail, em minúsculas, no formato `{dominio: quantidade}`.
- `GET /clientes/nomes`: responde 200 com a lista dos nomes dos clientes, na ordem de criação, no formato `["Nome", "Outro nome"]`. Um nome usado por mais de um cliente aparece uma vez para cada um; sem clientes, a lista é `[]`.
