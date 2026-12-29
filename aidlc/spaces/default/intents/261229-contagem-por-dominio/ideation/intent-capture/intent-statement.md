# Documento de Intenção — Contagem de Clientes por Domínio de E-mail da Aurora Simulada

## Problem Statement

Hoje, para saber quantos clientes há em cada domínio de e-mail, é preciso listar todos e contar. [Q1]

A mudança acrescenta ao cadastro uma consulta que informa a quantidade de clientes de cada domínio. Domínio é a parte do e-mail depois do `@`, como `example.com`. [desc]

## Target Customer

- **Desenvolvedores que usam ou leem o cadastro**: passam a saber quantos clientes há em cada domínio sem listar todos nem contar. [Q1] [Q2]
- **Responsável pelo piloto**: decide e aprova; também continua o piloto do processo guiado por IA. [Q1] [Q2]

## Success Metrics

| Medida | Meta | Fonte |
|---|---|---|
| A contagem de cada domínio está certa | Sim, inclusive com o cadastro vazio e depois de criar, atualizar ou excluir clientes | [Q3] |
| Testes automatizados que passam, somando os atuais e os novos | 100% | [Q3] |

## Initiative Trigger

São dois motivos juntos: a falta dessa contagem no cadastro e a continuação do piloto. [Q1]

## Initial Scope Signal

- **Escopo do trabalho (`workflow-selected`)**: `poc`. [scope]
- **Dentro desta versão**: contagem de clientes por domínio de e-mail, com testes automatizados. [desc] [Q3]
- **Fora desta versão**: consultar a contagem de um único domínio. [Q4]
- **Fora desta versão**: listar os clientes de cada domínio. [Q4]
- **Fora desta versão**: mudar as consultas que já existem. [Q4]
- **Tamanho**: o pedido define a mudança como mínima. [desc]
- **Limite sobre os dados**: só dados fictícios. [desc]
- **Limite sobre o trabalho**: tudo é feito somente na pasta do projeto. [desc]
- **Forma do pedido**: o endereço de consulta e o formato da resposta que constam do pedido original seguem para a etapa de requisitos, sem detalhamento aqui. [desc]

## Assumptions & Open Questions

None.
