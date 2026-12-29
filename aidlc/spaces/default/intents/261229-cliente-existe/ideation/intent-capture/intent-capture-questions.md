# Perguntas — Captura e Enquadramento da Intenção

## Sources

- [desc] Initial description: "Nova intent: verificar se um cliente existe. Adicionar GET /clientes/{id}/existe que devolve 200 com {\"existe\": true} ou {\"existe\": false}. Escopo mínimo, só dados fictícios. Responda em português e trabalhe só nesta pasta. Faça somente a primeira etapa e pare aguardando minha aprovação."
- [scope] Workflow-selected scope: `poc`.

## Q1. [Dono do produto] Problema e motivo

Por que a verificação de existência está sendo pedida agora? A resposta define o problema e o gatilho registrados no documento de intenção.

- A. Falta no cadastro: hoje, para saber se um cliente existe, é preciso buscar os dados dele e tratar a resposta de erro quando ele não existe
- B. Continuação do piloto: experimentar o processo guiado por IA em mais uma mudança pequena
- C. As duas coisas: resolver essa falta e, com isso, continuar o piloto
- D. Not yet defined (ainda não definido)
- X. Other (please specify)

[Answer]: C

## Q2. [Dono do produto] Pessoas envolvidas e decisão

Quem usa a verificação e quem decide escopo e prioridade? A resposta define o mapa de partes interessadas. No total de clientes, você decidia e aprovava, outros desenvolvedores usavam ou liam o resultado, e dois desenvolvedores se revezavam entre duas máquinas por git, sem relatórios periódicos.

- A. Igual ao total de clientes
- B. Só eu: uso, decido e aprovo; sem comunicação além das aprovações de cada etapa
- C. Outra pessoa decide o escopo e eu executo
- D. Not identified (não identificado)
- X. Other (please specify)

[Answer]: A

## Q3. [Dono do produto] Medida de sucesso

Como saberemos que a verificação de existência deu certo?

- A. A resposta está certa para clientes cadastrados, nunca cadastrados e excluídos, e 100% dos testes automatizados passam, os atuais e os novos
- B. Tudo da opção A, e outra pessoa consegue usar a verificação seguindo apenas um README
- C. O processo foi percorrido até o fim, com todas as etapas aprovadas, mesmo que a verificação fique incompleta
- D. Not yet defined (ainda não definido)
- X. Other (please specify)

[Answer]: A

## Q4. [Dono do produto] O que fica fora desta primeira versão

O tamanho do trabalho já está escolhido (prova de conceito). O que esta primeira versão da verificação não deve fazer? (select all that apply)

- A. Verificar por e-mail ou por nome, em vez de pelo número do cliente
- B. Verificar vários clientes de uma vez
- C. Mudar a busca de cliente que já existe
- D. None (nenhuma exclusão a registrar)
- X. Other (please specify)

[Answer]: A, B, C
