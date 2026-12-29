# Documento de Intenção — Busca de Clientes por E-mail da Aurora Simulada

## Problem Statement

Hoje, para achar um cliente pelo e-mail no cadastro da Aurora Simulada, é preciso listar todos os clientes e procurar na lista. [Q1]

A mudança acrescenta ao cadastro uma busca por e-mail: quem informa um e-mail completo recebe o cliente que tem exatamente aquele e-mail, sem diferença entre maiúsculas e minúsculas. [desc]

## Target Customer

- **Desenvolvedores que usam ou leem o cadastro**: passam a achar um cliente pelo e-mail sem percorrer a lista inteira. [Q1] [Q2]
- **Responsável pelo piloto**: decide e aprova; também continua o piloto do processo guiado por IA, agora numa mudança pequena sobre código que já existe. [Q1] [Q2]

## Success Metrics

| Medida | Meta | Fonte |
|---|---|---|
| A busca encontra o cliente certo, com o e-mail escrito em maiúsculas ou em minúsculas | Sim, nos dois casos | [Q3] |
| Testes automatizados que passam, somando os 16 atuais e os novos | 100% | [Q3] |

## Initiative Trigger

São dois motivos juntos: a falta dessa busca no cadastro e a continuação do piloto. [Q1]

## Initial Scope Signal

- **Escopo do trabalho (`workflow-selected`)**: `poc`. [scope]
- **Dentro desta versão**: busca por e-mail completo, sem diferenciar maiúsculas de minúsculas, com testes automatizados. [desc] [Q3]
- **Fora desta versão**: busca por parte do e-mail, por exemplo só o domínio. [Q4]
- **Fora desta versão**: busca por nome ou por outros campos. [Q4]
- **Fora desta versão**: dividir em páginas ou ordenar a lista de clientes. [Q4]
- **Limite sobre os dados**: somente dados fictícios. [desc]
- **Limites de trabalho**: atuar somente na pasta do projeto e responder em português. [desc]
- **Forma do pedido**: o endereço de consulta que consta do pedido original segue para a etapa de requisitos, sem detalhamento aqui. [desc]

## Assumptions & Open Questions

None.
