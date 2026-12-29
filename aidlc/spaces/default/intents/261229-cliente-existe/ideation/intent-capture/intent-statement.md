# Documento de Intenção — Verificação de Existência de Cliente da Aurora Simulada

## Problem Statement

Hoje, para saber se um cliente existe, é preciso buscar os dados dele e tratar a resposta de erro quando ele não existe. [Q1]

A mudança acrescenta ao cadastro uma consulta que responde se um cliente existe ou não. [desc]

## Target Customer

- **Desenvolvedores que usam ou leem o cadastro**: passam a saber se um cliente existe sem buscar os dados dele nem tratar um erro. [Q1] [Q2]
- **Responsável pelo piloto**: decide e aprova; também continua o piloto do processo guiado por IA. [Q1] [Q2]

## Success Metrics

| Medida | Meta | Fonte |
|---|---|---|
| A resposta sobre a existência está certa | Sim, para clientes cadastrados, nunca cadastrados e excluídos | [Q3] |
| Testes automatizados que passam, somando os atuais e os novos | 100% | [Q3] |

## Initiative Trigger

São dois motivos juntos: a falta dessa verificação no cadastro e a continuação do piloto. [Q1]

## Initial Scope Signal

- **Escopo do trabalho (`workflow-selected`)**: `poc`. [scope]
- **Dentro desta versão**: verificação da existência de um cliente pelo seu número, com testes automatizados. [desc] [Q3]
- **Fora desta versão**: verificar por e-mail ou por nome. [Q4]
- **Fora desta versão**: verificar vários clientes de uma vez. [Q4]
- **Fora desta versão**: mudar a busca de cliente que já existe. [Q4]
- **Tamanho**: o pedido define a mudança como mínima. [desc]
- **Limite sobre os dados**: só dados fictícios. [desc]
- **Limite sobre o trabalho**: tudo é feito somente na pasta do projeto. [desc]
- **Forma do pedido**: o endereço de consulta e o formato da resposta que constam do pedido original seguem para a etapa de requisitos, sem detalhamento aqui. [desc]

## Assumptions & Open Questions

None.
