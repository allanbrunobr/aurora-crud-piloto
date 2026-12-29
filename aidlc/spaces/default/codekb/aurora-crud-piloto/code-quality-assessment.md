# Avaliação da qualidade do código

Avaliação feita só por leitura. Os testes não foram executados nesta etapa.

## Testes

Há 25 testes com `node:test`: 19 do contrato HTTP, 5 das regras do cadastro e 1 do início do programa. Não há medição de cobertura configurada.

Cobertos: todas as operações de clientes, validação, e-mail repetido, busca por e-mail, caminho desconhecido e método não suportado em `/clientes/{id}`.

Sem teste:

- `/clientes/total`; o caso de id não numérico é testado com `/clientes/abc`, que responde 404.
- Corpo acima de 100 KB (413) e falha inesperada (500).
- Método não suportado em `/clientes` (405).
- `PORT` inválida e porta já em uso.

## Indicadores

| Aspecto | Avaliação | Evidência |
|---|---|---|
| Clareza dos nomes | Boa | Nomes descritivos e consistentes em português |
| Tamanho das funções | Bom | Funções curtas; `criarCadastro` é maior por agrupar as operações |
| Tratamento de erros | Bom | Conversão central em `responderErro`; falhas inesperadas vão para o console |
| Duplicação e código morto | Bom | Nada relevante encontrado |
| Linter e formatador | Ausentes | Nenhuma configuração |
| CI/CD | Ausente | Nenhum pipeline |
| Documentação | Regular | Bons comentários no código; README com uma frase, sem endpoints nem instruções de uso |

## Dívida técnica e riscos

| Item | Impacto |
|---|---|
| Dados só em memória | Tudo se perde ao encerrar; aceitável enquanto os dados forem fictícios |
| Sem controle de acesso | Seguro só enquanto a API escutar em `127.0.0.1` |
| Busca e checagem de e-mail percorrem todos os clientes | Fica mais lento com o crescimento do cadastro |
| Sem linter nem CI | Problemas dependem de verificação manual |

Não foram encontrados marcadores TODO, FIXME ou HACK, nem credenciais no código.
