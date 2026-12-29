# Perguntas — Captura e Enquadramento da Intenção

## Sources

- [desc] Initial description: "Nova intent: contar clientes cadastrados. Adicionar GET /clientes/total que devolve {\"total\": N} com a quantidade de clientes fictícios cadastrados. Escopo pequeno."
- [scope] Workflow-selected scope: `poc`.

## Q1. [Dono do produto] Problema e motivo

Por que o total de clientes está sendo pedido agora? A resposta define o problema e o gatilho registrados no documento de intenção.

- A. Falta no cadastro: hoje, para saber quantos clientes existem, é preciso listar todos e contar
- B. Continuação do piloto: experimentar o processo guiado por IA em mais uma mudança pequena
- C. As duas coisas: resolver essa falta e, com isso, continuar o piloto
- D. Not yet defined (ainda não definido)
- X. Other (please specify)

[Answer]: C

## Q2. [Dono do produto] Pessoas envolvidas e decisão

Quem usa o total e quem decide escopo e prioridade? A resposta define o mapa de partes interessadas. Na busca por e-mail, você decidia e aprovava, outros desenvolvedores usavam ou liam o resultado, e dois desenvolvedores se revezavam entre duas máquinas por git, sem relatórios periódicos.

- A. Igual à busca por e-mail
- B. Só eu: uso, decido e aprovo; sem comunicação além das aprovações de cada etapa
- C. Outra pessoa decide o escopo e eu executo
- D. Not identified (não identificado)
- X. Other (please specify)

[Answer]: A

## Q3. [Dono do produto] Medida de sucesso

Como saberemos que o total de clientes deu certo?

- A. O total bate com a quantidade de clientes cadastrados, inclusive com o cadastro vazio e depois de criar ou excluir clientes, e 100% dos testes automatizados passam, os atuais e os novos
- B. Tudo da opção A, e outra pessoa consegue usar o total seguindo apenas um README
- C. O processo foi percorrido até o fim, com todas as etapas aprovadas, mesmo que o total fique incompleto
- D. Not yet defined (ainda não definido)
- X. Other (please specify)

[Answer]: A

## Q4. [Dono do produto] O que fica fora desta primeira versão

O tamanho do trabalho já está escolhido (prova de conceito). O que esta primeira versão do total não deve fazer? (select all that apply)

- A. Contar só uma parte dos clientes (por exemplo, filtrando por e-mail ou por nome)
- B. Outras estatísticas além do total (por exemplo, clientes novos por período)
- C. Mudar a lista de clientes que já existe (por exemplo, incluir o total nela)
- D. None (nenhuma exclusão a registrar)
- X. Other (please specify)

[Answer]: D

## Consolidated Summary Confirmation

- Motivo: hoje é preciso listar todos os clientes e contar para saber quantos existem; resolver isso também continua o piloto do processo guiado por IA (Q1)
- Pessoas: você decide e aprova; outros desenvolvedores usam ou leem o resultado, sem relatórios periódicos; dois desenvolvedores se revezam entre duas máquinas por git (Q2)
- Sucesso: o total bate com a quantidade de clientes cadastrados, inclusive com o cadastro vazio e depois de criar ou excluir clientes, e 100% dos testes passam, os atuais e os novos (Q3)
- Fora desta versão: nenhuma exclusão a registrar (Q4)

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
