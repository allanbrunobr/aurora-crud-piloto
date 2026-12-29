# Perguntas — Captura e Enquadramento da Intenção

## Sources

- [desc] Initial description: "Nova intenção: adicionar busca de clientes por e-mail ao CRUD da Aurora Simulada, com GET /clientes?email= e correspondência exata sem diferenciar maiúsculas. Apenas dados fictícios. Responda em português e trabalhe só nesta pasta. Faça somente a primeira etapa e pare aguardando minha aprovação."
- [scope] Workflow-selected scope: `poc`.

## Q1. [Dono do produto] Problema e motivo

Por que a busca por e-mail está sendo pedida agora? A resposta define o problema e o gatilho registrados no documento de intenção.

- A. Falta no cadastro: hoje, para achar um cliente pelo e-mail, é preciso listar todos e procurar na lista
- B. Continuação do piloto: experimentar o processo guiado por IA numa mudança pequena sobre código que já existe
- C. As duas coisas: resolver essa falta e, com isso, continuar o piloto
- D. Not yet defined (ainda não definido)
- X. Other (please specify)

[Answer]: C
**Mode:** chat — 2026-12-29T12:29:02Z

## Q2. [Dono do produto] Pessoas envolvidas e decisão

Quem usa a busca e quem decide escopo e prioridade? A resposta define o mapa de partes interessadas. No cadastro original, você decidia e outros desenvolvedores usavam ou liam o resultado.

- A. Igual ao cadastro original: eu decido e aprovo; outros desenvolvedores usam ou leem o resultado, sem relatórios periódicos
- B. Só eu: uso, decido e aprovo; sem comunicação além das aprovações de cada etapa
- C. Outra pessoa decide o escopo e eu executo
- D. Not identified (não identificado)
- X. Other (please specify)

[Answer]: A, mas dois desenvolvedores se revezam entre duas máquinas por git
**Mode:** chat — 2026-12-29T12:29:02Z

## Q3. [Dono do produto] Medida de sucesso

Como saberemos que a busca por e-mail deu certo?

- A. A busca encontra o cliente certo com o e-mail em maiúsculas ou minúsculas, e 100% dos testes automatizados passam, os 16 atuais e os novos
- B. Tudo da opção A, e outra pessoa consegue usar a busca seguindo apenas um README
- C. O processo foi percorrido até o fim, com todas as etapas aprovadas, mesmo que a busca fique incompleta
- D. Not yet defined (ainda não definido)
- X. Other (please specify)

[Answer]: A
**Mode:** chat — 2026-12-29T12:29:02Z

## Q4. [Dono do produto] O que fica fora desta primeira versão

O tamanho do trabalho já está escolhido (prova de conceito). O que esta primeira versão da busca não deve fazer? (select all that apply)

- A. Busca por parte do e-mail (por exemplo, só o domínio)
- B. Busca por nome ou por outros campos
- C. Dividir em páginas ou ordenar a lista de clientes
- D. None (nenhuma exclusão a registrar)
- X. Other (please specify)

[Answer]: A, B, C
**Mode:** chat — 2026-12-29T12:29:02Z

## Consolidated Summary Confirmation

- Motivo: hoje é preciso listar todos os clientes para achar um pelo e-mail; resolver isso também continua o piloto do processo guiado por IA (Q1)
- Pessoas: você decide e aprova; outros desenvolvedores usam ou leem o resultado, sem relatórios periódicos; dois desenvolvedores se revezam entre duas máquinas por git (Q2)
- Sucesso: a busca encontra o cliente certo com o e-mail em maiúsculas ou minúsculas, e 100% dos testes passam, os 16 atuais e os novos (Q3)
- Fora desta versão: busca por parte do e-mail; busca por nome ou outros campos; dividir em páginas ou ordenar a lista (Q4)

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
