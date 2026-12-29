# Perguntas — Análise de Requisitos do Total de Clientes

## Q1. [Dono do produto] Outros métodos em `/clientes/total`

O que `/clientes/total` deve responder a métodos diferentes de `GET`, como `PUT`, `DELETE` e `POST`? Hoje `PUT` e `DELETE` respondem 404 ("Cliente não encontrado."), porque `total` é tratado como o id de um cliente que não existe; `POST` responde 405.

- A. Erro 405 para todos, informando que só `GET` é aceito, como já acontece em `/clientes` com métodos não suportados
- B. Manter as respostas de hoje: 404 para `PUT` e `DELETE`, 405 para os demais
- X. Other (please specify)

[Answer]: A

## Q2. [Dono do produto] Parâmetros no pedido do total

O que `GET /clientes/total` deve responder quando vem com parâmetros, por exemplo `?email=ana@example.com`? A listagem aceita esse filtro, então alguém pode esperar o mesmo aqui. Na etapa de intenção nenhuma exclusão foi registrada, e a resposta define se a contagem filtrada faz parte desta versão.

- A. Ignorar os parâmetros e devolver sempre o total geral; contagem filtrada fica fora desta versão
- B. Contar só os clientes que atendem ao filtro `email`, com as mesmas regras da busca
- C. Recusar com erro 400 qualquer parâmetro
- X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

- Outros métodos em `/clientes/total`: erro 405 para todos, informando que só `GET` é aceito (Q1)
- Parâmetros no pedido: ignorados; a resposta é sempre o total geral, e a contagem filtrada fica fora desta versão (Q2)
- Detalhe que assumi: a resposta tem status 200 e só o campo `total`, um número inteiro; com o cadastro vazio, `{"total": 0}`
- Detalhe que assumi: o total reflete na hora cada criação e exclusão; atualizar um cliente não muda o total
- Detalhe que assumi: a listagem, a busca por e-mail e as operações por id continuam iguais, inclusive o 404 para outros ids inválidos, como `/clientes/abc`

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
