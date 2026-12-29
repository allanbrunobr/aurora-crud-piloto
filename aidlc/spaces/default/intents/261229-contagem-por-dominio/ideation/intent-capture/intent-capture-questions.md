# Perguntas — Captura e Enquadramento da Intenção

## Sources

- [desc] Initial description: "Nova intent: contar clientes por domínio de e-mail. Adicionar GET /clientes/contagem-por-dominio que devolve 200 com um objeto {dominio: quantidade}. Escopo poc mínimo, só dados fictícios. Responda em português, seja breve e trabalhe só nesta pasta. Faça somente a primeira etapa e pare aguardando minha aprovação. Mantenha ligados: revisões (--review advisory), aprendizados (--learnings on) e confirmação do resumo (--summary-confirmation on)."
- [scope] Workflow-selected scope: `poc`.

## Q1. [Dono do produto] Problema e motivo

Por que a contagem por domínio está sendo pedida agora? A resposta define o problema e o gatilho registrados no documento de intenção.

- A. Falta no cadastro: hoje, para saber quantos clientes há em cada domínio de e-mail, é preciso listar todos e contar
- B. Continuação do piloto: experimentar o processo guiado por IA em mais uma mudança pequena
- C. As duas coisas: resolver essa falta e, com isso, continuar o piloto
- D. Not yet defined (ainda não definido)
- X. Other (please specify)

[Answer]: C

**Mode:** chat — 2026-12-29T18:30:54Z

## Q2. [Dono do produto] Pessoas envolvidas e decisão

Quem usa a contagem e quem decide escopo e prioridade? A resposta define o mapa de partes interessadas. Na verificação de existência de cliente, você decidia e aprovava, outros desenvolvedores usavam ou liam o resultado, e dois desenvolvedores se revezavam entre duas máquinas por git, sem relatórios periódicos.

- A. Igual à verificação de existência de cliente
- B. Só eu: uso, decido e aprovo; sem comunicação além das aprovações de cada etapa
- C. Outra pessoa decide o escopo e eu executo
- D. Not identified (não identificado)
- X. Other (please specify)

[Answer]: A

**Mode:** chat — 2026-12-29T18:30:54Z

## Q3. [Dono do produto] Medida de sucesso

Como saberemos que a contagem por domínio deu certo?

- A. A contagem de cada domínio está certa, inclusive com o cadastro vazio e depois de criar, atualizar ou excluir clientes, e 100% dos testes automatizados passam, os atuais e os novos
- B. Tudo da opção A, e outra pessoa consegue usar a contagem seguindo apenas o README
- C. O processo foi percorrido até o fim, com todas as etapas aprovadas, mesmo que a contagem fique incompleta
- D. Not yet defined (ainda não definido)
- X. Other (please specify)

[Answer]: A

**Mode:** chat — 2026-12-29T18:30:54Z

## Q4. [Dono do produto] O que fica fora desta primeira versão

O tamanho do trabalho já está escolhido (prova de conceito). O que esta primeira versão da contagem não deve fazer? (select all that apply)

- A. Consultar a contagem de um único domínio
- B. Listar os clientes de cada domínio
- C. Mudar as consultas que já existem
- D. None (nenhuma exclusão a registrar)
- X. Other (please specify)

[Answer]: A, B, C

**Mode:** chat — 2026-12-29T18:30:54Z

## Consolidated Summary Confirmation

Does this all look correct before I generate the artifact?

- Motivo: hoje é preciso listar todos os clientes e contar para saber quantos há em cada domínio de e-mail; resolver isso também continua o piloto do processo guiado por IA
- Pessoas: você decide e aprova; outros desenvolvedores usam ou leem o resultado, sem relatórios periódicos; dois desenvolvedores se revezam entre duas máquinas por git
- Sucesso: a contagem de cada domínio está certa, inclusive com o cadastro vazio e depois de criar, atualizar ou excluir clientes, e 100% dos testes passam, os atuais e os novos
- Fora desta versão: consultar um único domínio, listar os clientes de cada domínio e mudar as consultas que já existem

Opções:

- Looks correct
- Request changes

[Answer]: Looks correct
