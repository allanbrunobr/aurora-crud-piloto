# Perguntas — Análise de Requisitos

## Q1. [Dono do produto] Email repetido

Dois clientes podem ter o mesmo email? A resposta define se criar ou atualizar um cliente pode ser recusado por duplicidade.

- A. Não: recusar com erro de conflito (HTTP 409), sem diferenciar maiúsculas de minúsculas
- B. Sim: emails repetidos são aceitos
- C. Not yet defined (ainda não definido)
- X. Other (please specify)

[Answer]:

## Q2. [Desenvolvedor] Identificador do cliente

Quem define o id e em que formato? A resposta define o endereço de cada cliente na API.

- A. A API gera um número sequencial (1, 2, 3...), e um id enviado por quem chama é ignorado
- B. A API gera um UUID, e um id enviado por quem chama é ignorado
- C. Quem chama a API informa o id
- X. Other (please specify)

[Answer]:

## Q3. [Desenvolvedor] Forma de atualizar

Ao atualizar um cliente, o que quem chama precisa enviar?

- A. Nome e email completos, sempre (PUT)
- B. Só os campos que mudam (PATCH)
- C. As duas formas (PUT e PATCH)
- X. Other (please specify)

[Answer]:

## Q4. [Qualidade] Mínimo de testes

A meta aprovada é 100% dos testes passando, mas ela não diz o que precisa ser testado. Qual é o mínimo?

- A. Cada operação (criar, listar, consultar por id, atualizar, excluir) com o caso de sucesso, mais os erros de dados inválidos e de cliente inexistente
- B. Só o caso de sucesso de cada operação
- C. Not yet defined (ainda não definido)
- X. Other (please specify)

[Answer]:
