# Documento de Intenção — Cadastro de Clientes da Aurora Simulada

## Problem Statement

Falta um projeto pequeno e fictício, percorrido do início ao fim, para experimentar o desenvolvimento guiado por IA. O cadastro de clientes da Aurora Simulada é o objeto desse piloto. [Q1] [desc]

O cadastro permite criar, consultar, atualizar e excluir clientes, cada um com identificador, nome e email fictícios. [desc] [Q3]

## Target Customer

- **Responsável pelo piloto**: decide o escopo e aprova cada etapa; o piloto lhe permite experimentar o processo num caso pequeno. [Q1] [Q2]
- **Outros desenvolvedores**: vão usar ou ler o resultado. [Q2]

## Success Metrics

| Medida | Meta | Fonte |
|---|---|---|
| Operações de cadastro que funcionam (criar, consultar, atualizar, excluir) | 4 de 4 | [Q3] |
| Testes automatizados que passam | 100% | [Q3] |

## Initiative Trigger

O gatilho é o próprio piloto: experimentar agora o processo num projeto pequeno e fictício. [Q1]

## Initial Scope Signal

- **Escopo do trabalho (`workflow-selected`)**: `poc`. [scope]
- **Dentro desta versão**: criar, consultar, atualizar e excluir clientes, com testes automatizados. [desc] [Q3]
- **Fora desta versão**: login e controle de acesso. [Q4]
- **Fora desta versão**: guardar os dados depois que o serviço é desligado. [Q4]
- **Fora desta versão**: tela para o usuário e publicação em servidor. [Q4]
- **Limite sobre os dados**: somente dados fictícios. [Q4] [desc]
- **Limites de trabalho**: atuar somente na pasta do projeto, responder em português e parar para aprovação ao final de cada etapa. [desc]
- **Restrições técnicas**: as que constam do pedido original seguem para a etapa de requisitos, sem detalhamento aqui. [desc]

## Assumptions & Open Questions

None.
