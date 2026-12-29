# Resultados dos Testes — Verificação de Existência de Cliente

Fontes: `code-generation-plan.md`, `unit-test-instructions.md` e `code-summary.md`. Execução em 2026-12-29, com Node.js v22.23.4.

## Build

Sucesso. Não há compilação; `node --check src/index.js` terminou sem erro, e o teste de inicialização subiu a API em um processo próprio.

## Testes

| Comando | Total | Passaram | Falharam | Pulados |
|---|---|---|---|---|
| `node --test test/clientes.test.js test/api.test.js` | 34 | 34 | 0 | 0 |
| `npm test` (suíte completa) | 35 | 35 | 0 | 0 |

A suíte completa inclui os 34 testes do primeiro comando: são 35 testes ao todo, os 30 anteriores e 5 novos. Não houve falhas.

## Critérios de aceite

| Critério | Teste | Resultado |
|---|---|---|
| FR1.1: cliente 1 cadastrado, `{"existe": true}` | `existe responde true para cliente cadastrado e false para os demais` | passou |
| FR1.2: id 999, `{"existe": false}` | `existe responde true para cliente cadastrado e false para os demais` | passou |
| FR1.2: cliente 1 excluído, `{"existe": false}` | `existe responde true para cliente cadastrado e false para os demais` | passou |
| FR1.3: ids `abc` e `0`, 200 com `{"existe": false}` | `existe com id que não é inteiro positivo responde 200 com false` | passou |
| FR1.4: `?email=ninguem@example.com`, `{"existe": true}` | `existe ignora parâmetros, inclusive email` | passou |
| FR2.1: `POST`, `PUT` e `DELETE`, 405, `Allow: GET`, `erro` preenchido, nada alterado | `existe recusa outros métodos com 405 e não altera os clientes` | passou |
| FR3.1: os 30 testes anteriores, sem alteração | suíte completa | passou |

A operação do cadastro também tem teste próprio, sem HTTP: `existe só é verdadeiro para o id de um cliente que continua cadastrado`, que passou.

## Verificação das metas

| Meta | Resultado | Evidência | Veredito |
|---|---|---|---|
| NFR1 | 6 de 6 requisitos com teste; 35 de 35 testes passando | tabelas acima | Met |
| NFR2 | nenhuma dependência declarada | `package.json`, sem mudança | Met |
| NFR3 | só nomes inventados e e-mails de `example.com` | busca por e-mails em `src/`, `test/` e `README.md` e leitura da mudança | Met |
| TC-1 | 30 de 30 testes anteriores passando, sem edição | suíte completa e `git diff` de `test/`, só com acréscimos | Met |

## Cobertura de linhas

Não medida. Nenhuma fonte define meta.
