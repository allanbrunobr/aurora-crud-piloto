# Documento de Intenção — Total de Clientes da Aurora Simulada

## Problem Statement

Hoje, para saber quantos clientes existem no cadastro, é preciso listar todos e contar. [Q1]

A mudança acrescenta ao cadastro uma consulta que informa a quantidade de clientes fictícios cadastrados. [desc]

## Target Customer

- **Desenvolvedores que usam ou leem o cadastro**: passam a saber o total de clientes sem listar e contar. [Q1] [Q2]
- **Responsável pelo piloto**: decide e aprova; também continua o piloto do processo guiado por IA. [Q1] [Q2]

## Success Metrics

| Medida | Meta | Fonte |
|---|---|---|
| O total bate com a quantidade de clientes cadastrados | Sim, inclusive com o cadastro vazio e depois de criar ou excluir clientes | [Q3] |
| Testes automatizados que passam, somando os atuais e os novos | 100% | [Q3] |

## Initiative Trigger

São dois motivos juntos: a falta desse total no cadastro e a continuação do piloto. [Q1]

## Initial Scope Signal

- **Escopo do trabalho (`workflow-selected`)**: `poc`. [scope]
- **Dentro desta versão**: consulta do total de clientes cadastrados, com testes automatizados. [desc] [Q3]
- **Fora desta versão**: nenhuma exclusão foi registrada. [Q4]
- **Tamanho**: o pedido define a mudança como pequena. [desc]
- **Limite sobre os dados**: a contagem é de clientes fictícios. [desc]
- **Forma do pedido**: o endereço de consulta e o formato da resposta que constam do pedido original seguem para a etapa de requisitos, sem detalhamento aqui. [desc]

## Assumptions & Open Questions

None.
