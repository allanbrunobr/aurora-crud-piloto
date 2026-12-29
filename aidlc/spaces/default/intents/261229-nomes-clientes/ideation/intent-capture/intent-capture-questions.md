# Perguntas — Captura e Enquadramento da Intenção

## Sources

- [desc] Initial description: "Nova intent: listar só os nomes dos clientes fictícios da Aurora Simulada em GET /clientes/nomes. Escopo poc mínimo. Responda em português, seja breve e trabalhe só nesta pasta. Mantenha ligados: revisões (--review advisory), aprendizados (--learnings on) e confirmação do resumo (--summary-confirmation on)."
- [scope] Workflow-selected scope: `poc`.

## Q1. [Dono do produto] Problema e motivo

Por que a lista só com os nomes está sendo pedida agora? A resposta define o problema e o gatilho registrados no documento de intenção.

- A. Falta no cadastro: hoje, para ver os nomes, é preciso listar os clientes com todos os dados, inclusive o e-mail
- B. Continuação do piloto: experimentar o processo guiado por IA em mais uma mudança pequena
- C. As duas coisas: resolver essa falta e, com isso, continuar o piloto
- D. Not yet defined (ainda não definido)
- X. Other (please specify)

[Answer]: C

## Q2. [Dono do produto] Pessoas envolvidas e decisão

Quem usa a lista de nomes e quem decide escopo e prioridade? A resposta define o mapa de partes interessadas. Na contagem por domínio, você decidia e aprovava, outros desenvolvedores usavam ou liam o resultado, e dois desenvolvedores se revezavam entre duas máquinas por git, sem relatórios periódicos.

- A. Igual à contagem por domínio
- B. Só eu: uso, decido e aprovo; sem comunicação além das aprovações de cada etapa
- C. Outra pessoa decide o escopo e eu executo
- D. Not identified (não identificado)
- X. Other (please specify)

[Answer]: A

## Q3. [Dono do produto] Medida de sucesso

Como saberemos que a lista de nomes deu certo?

- A. A lista traz só os nomes de todos os clientes cadastrados, inclusive com o cadastro vazio e depois de criar, atualizar ou excluir clientes, e 100% dos testes automatizados passam, os atuais e os novos
- B. Tudo da opção A, e o README explica como usar a lista
- C. O processo foi percorrido até o fim, com todas as etapas aprovadas, mesmo que a lista fique incompleta
- D. Not yet defined (ainda não definido)
- X. Other (please specify)

[Answer]: B

## Q4. [Dono do produto] O que fica fora desta primeira versão

O tamanho do trabalho já está escolhido (prova de conceito). O que esta primeira versão da lista de nomes não deve fazer? (select all that apply)

- A. Filtrar ou buscar por nome
- B. Dividir a lista em páginas
- C. Mudar as consultas que já existem
- D. None (nenhuma exclusão a registrar)
- X. Other (please specify)

[Answer]: A, B, C

## Consolidated Summary Confirmation

- Motivo: hoje, para ver os nomes, é preciso listar os clientes com todos os dados, inclusive o e-mail; resolver isso também continua o piloto do processo guiado por IA
- Pessoas: você decide e aprova; outros desenvolvedores usam ou leem o resultado, sem relatórios periódicos; dois desenvolvedores se revezam entre duas máquinas por git
- Sucesso: a lista traz só os nomes de todos os clientes, inclusive com o cadastro vazio e depois de criar, atualizar ou excluir; 100% dos testes passam, os atuais e os novos; e o README explica como usar a lista
- Fora desta versão: filtrar ou buscar por nome, dividir a lista em páginas e mudar as consultas que já existem

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
