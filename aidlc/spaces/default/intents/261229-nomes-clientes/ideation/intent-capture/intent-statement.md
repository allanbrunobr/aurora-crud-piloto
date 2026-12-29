# Documento de Intenção — Lista de Nomes dos Clientes da Aurora Simulada

## Problem Statement

Hoje, para ver os nomes dos clientes, é preciso listar os clientes com todos os dados, inclusive o e-mail. [Q1]

A mudança acrescenta ao cadastro uma consulta que lista só os nomes dos clientes fictícios. [desc]

## Target Customer

- **Desenvolvedores que usam ou leem o cadastro**: passam a ver os nomes sem receber os demais dados dos clientes. [Q1] [Q2]
- **Responsável pelo piloto**: decide e aprova; também continua o piloto do processo guiado por IA. [Q1] [Q2]

## Success Metrics

| Medida | Meta | Fonte |
|---|---|---|
| A lista traz só os nomes, de todos os clientes cadastrados | Sim, inclusive com o cadastro vazio e depois de criar, atualizar ou excluir clientes | [Q3] |
| Testes automatizados que passam, somando os atuais e os novos | 100% | [Q3] |
| O README explica como usar a lista | Sim | [Q3] |

## Initiative Trigger

São dois motivos juntos: a falta dessa lista no cadastro e a continuação do piloto. [Q1]

## Initial Scope Signal

- **Escopo do trabalho (`workflow-selected`)**: `poc`. [scope]
- **Dentro desta versão**: lista só com os nomes dos clientes, com testes automatizados e explicação no README. [desc] [Q3]
- **Fora desta versão**: filtrar ou buscar por nome. [Q4]
- **Fora desta versão**: dividir a lista em páginas. [Q4]
- **Fora desta versão**: mudar as consultas que já existem. [Q4]
- **Tamanho**: o pedido define a mudança como mínima. [desc]
- **Limite sobre os dados**: os clientes são fictícios. [desc]
- **Limite sobre o trabalho**: tudo é feito somente na pasta do projeto. [desc]
- **Forma do pedido**: o endereço de consulta que consta do pedido original segue para a etapa de requisitos, sem detalhamento aqui. [desc]

## Assumptions & Open Questions

None.
