# Avaliação da qualidade do código

Avaliação feita só por leitura. Os testes não foram executados nesta etapa.

## Testes

Há 41 testes com `node:test`: 30 do contrato HTTP, 10 das regras do cadastro e 1 do início do programa. Não há medição de cobertura configurada.

Cobertos: todas as operações de clientes, validação, e-mail repetido, busca por e-mail, total de clientes, contagem por domínio, existência por id, caminho desconhecido e método não suportado em `/clientes/{id}`, `/clientes/total`, `/clientes/contagem-por-dominio` e `/clientes/{id}/existe`. Na consulta por id, há testes para cliente existente, inexistente (`999`), excluído e id não numérico (`abc`). Na existência, também para o id `0`. A contagem por domínio é testada com domínios diferentes, subdomínio e diferença de maiúsculas.

Sem teste:

- Clientes diferentes com o mesmo nome.
- Ordem da listagem depois de atualizar um entre vários clientes.
- Parâmetros ignorados em `/clientes/contagem-por-dominio`.
- Ids numéricos inválidos: `0` em `/clientes/{id}`; `-1`, `1.5` e `01` em qualquer caminho.
- Corpo acima de 100 KB (413) e falha inesperada (500).
- Método não suportado em `/clientes` (405).
- `PORT` inválida e porta já em uso.

## Indicadores

| Aspecto | Avaliação | Evidência |
|---|---|---|
| Clareza dos nomes | Boa | Nomes descritivos e consistentes em português |
| Tamanho das funções | Bom | Funções curtas; `criarCadastro` é maior por agrupar as operações |
| Tratamento de erros | Bom | Conversão central em `responderErro`; falhas inesperadas vão para o console |
| Duplicação e código morto | Bom | Nada relevante no código; os três testes HTTP de método recusado nas consultas são quase iguais |
| Linter e formatador | Ausentes | Nenhuma configuração |
| CI/CD | Ausente | Nenhum pipeline |
| Documentação | Regular | Bons comentários no código; o README descreve só `/clientes/total`, `/clientes/{id}/existe` e `/clientes/contagem-por-dominio`, na seção "Rotas de consulta", sem as demais rotas nem instruções de uso |

## Dívida técnica e riscos

| Item | Impacto |
|---|---|
| Dados só em memória | Tudo se perde ao encerrar; aceitável enquanto os dados forem fictícios |
| Sem controle de acesso | Seguro só enquanto a API escutar em `127.0.0.1` |
| Listagem, contagem por domínio, busca e checagem de e-mail percorrem todos os clientes | Fica mais lento com o crescimento do cadastro; as consultas por id e o total não têm esse custo |
| Sem linter nem CI | Problemas dependem de verificação manual |

Não foram encontrados marcadores TODO, FIXME ou HACK, nem credenciais no código.
