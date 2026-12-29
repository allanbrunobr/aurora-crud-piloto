# Resumo do Código — Lista de Nomes dos Clientes

`GET /clientes/nomes` responde 200 com a lista dos nomes, um por cliente, na ordem de criação. Os 45 testes dos dois arquivos alterados passaram. A suíte completa (`npm test`) não rodou nesta etapa.

## Arquivos alterados

| Arquivo | Mudança |
|---|---|
| `src/clientes.js` | `listarNomes()`: devolve uma lista nova só com os nomes |
| `src/api.js` | `rotasDosNomes(cadastro)`, só com `GET`; caminho novo reconhecido antes do padrão por id |
| `test/clientes.test.js` | 2 testes novos |
| `test/api.test.js` | 3 testes novos, por HTTP |
| `README.md` | Um item novo em "Rotas de consulta" (FR2.1) |

Nenhum arquivo de código foi criado, e os testes que já existiam não mudaram.

## Decisões

- **Operação própria no cadastro.** A API recebe só os nomes, sem passar pelos clientes completos.
- **Ordem e repetidos.** A lista segue a ordem do cadastro em memória e não remove nomes repetidos.

## Testes

Comando, na raiz do projeto: `node --test test/clientes.test.js test/api.test.js`.

| Momento | Testes | Aprovados | Reprovados |
|---|---|---|---|
| Antes da mudança | 40 | 40 | 0 |
| Depois da mudança no cadastro | 42 | 42 | 0 |
| Depois da mudança na API | 45 | 45 | 0 |

O README (FR2.1) foi conferido por leitura.

### Não executados nesta etapa

- **`npm test` (suíte completa).** Uma regra desta máquina bloqueia suítes de teste aqui e manda rodá-las no M1 Docker. Está prevista para Build and Test.
- **`test/index.test.js` (1 teste).** Só é executado pela suíte completa. Ele inicia `src/index.js` e consulta `GET /clientes`, passando por `src/api.js` e `src/clientes.js`, que mudaram.

Por isso, NFR1 e NFR2 só estarão comprovados depois da execução completa. Em `traceability.json`, o `OK` desses dois indica onde estão os testes, não que a suíte completa passou.

## Diferenças em relação ao plano

Nenhuma.
