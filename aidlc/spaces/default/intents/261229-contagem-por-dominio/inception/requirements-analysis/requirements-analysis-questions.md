# Perguntas — Análise de Requisitos da Contagem por Domínio

## Q1. [Dono do produto] O que conta como domínio

O que identifica o domínio de um cliente na contagem? A definição que estava no documento de intenção não veio do pedido, e a revisão recomendou confirmá-la. A resposta decide se `ana@example.com` e `bia@vendas.example.com` ficam em grupos separados.

- A. Tudo o que vem depois do `@`: `example.com` e `vendas.example.com` são domínios diferentes
- B. Só o domínio principal: `vendas.example.com` é somado a `example.com`
- X. Other (please specify)

[Answer]: A. tudo o que vem depois do @ (2026-12-29T19:17:04Z)
**Mode:** chat

## Q2. [Dono do produto] Maiúsculas e minúsculas no domínio

`Example.com` e `example.com` contam como o mesmo domínio? O cadastro guarda o e-mail como foi escrito, mas não diferencia maiúsculas de minúsculas ao procurar e-mails repetidos. A revisão da intenção deixou esse ponto para esta etapa.

- A. Sim, são o mesmo domínio, e a resposta o mostra em minúsculas
- B. Não, cada forma escrita é contada em separado
- X. Other (please specify)

[Answer]: A. sim, é o mesmo domínio, mostrado em minúsculas (2026-12-29T19:17:04Z)
**Mode:** chat

## Consolidated Summary Confirmation

- Domínio é tudo o que vem depois do `@`: `example.com` e `vendas.example.com` são contados em separado.
- `Example.com` e `example.com` são o mesmo domínio, e a resposta o mostra em minúsculas.

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
