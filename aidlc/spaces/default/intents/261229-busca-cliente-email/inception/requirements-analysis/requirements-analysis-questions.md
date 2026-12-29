# Perguntas — Análise de Requisitos da Busca por E-mail

## Q1. [Dono do produto] Formato da resposta da busca

O que `GET /clientes?email=` deve responder quando encontra o cliente e quando ninguém tem aquele e-mail? O e-mail é único no cadastro, então a busca acha no máximo um cliente. Hoje `GET /clientes` responde sempre uma lista.

- A. Sempre uma lista, com status 200: um cliente quando encontra, lista vazia quando não encontra
- B. O próprio cliente, com status 200, quando encontra; erro 404 quando não encontra, como na consulta por id
- X. Other (please specify)

[Answer]: A — "retornar sempre uma lista com 200"
**Mode:** chat — 2026-12-29T12:45:28Z

## Q2. [Dono do produto] E-mail vazio ou mal formado na busca

O que a busca deve responder quando o e-mail vem vazio (`?email=`) ou fora do formato `parte@dominio.algo` (por exemplo `?email=ana`)? Hoje tudo o que vem depois do `?` é ignorado, e esses pedidos devolvem a lista inteira.

- A. Recusar com erro 400 e uma mensagem em português, como já acontece ao criar um cliente com e-mail inválido
- B. Tratar como e-mail não encontrado, com a mesma resposta escolhida na pergunta sobre o formato da resposta (Q1)
- C. Vazio devolve a lista inteira, como hoje; mal formado é recusado com erro 400
- X. Other (please specify)

[Answer]: A — "retornar erro 400 para e-mail vazio ou inválido. Sem o parâmetro email, manter a listagem atual."
**Mode:** chat — 2026-12-29T12:45:28Z

## Consolidated Summary Confirmation

- Resposta da busca: sempre uma lista com status 200; um cliente quando encontra, lista vazia quando não encontra (Q1)
- E-mail vazio ou inválido na busca: erro 400 com mensagem em português (Q2)
- Sem o parâmetro `email`: a listagem atual continua igual (Q2)
- Detalhe que assumi: espaços nas pontas do e-mail buscado são removidos, como já ocorre no cadastro
- Detalhe que assumi: parâmetro `email` repetido no mesmo pedido é recusado com erro 400
- Detalhe que assumi: outros parâmetros continuam ignorados, como hoje
- Detalhe que assumi: vale a codificação usual de endereços; um `+` no e-mail precisa ser enviado como `%2B`

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
