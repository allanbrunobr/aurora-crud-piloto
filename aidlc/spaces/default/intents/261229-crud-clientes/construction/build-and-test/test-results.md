# Resultado dos Testes — Cadastro de Clientes

Execução de 2026-12-29, pouco antes de 05:58:53Z, na máquina de desenvolvimento.

## Build

Sucesso. Não há compilação. A inicialização de `src/index.js` foi confirmada pelo teste `index.js inicia a API na porta de PORT e responde aos pedidos`.

## Testes

Comando, vindo de `unit-test-instructions.md`: `M5_LEVE=1 node --test`

| Total | Passaram | Falharam | Cancelados | Pulados | Duração |
|---|---|---|---|---|---|
| 16 | 16 | 0 | 0 | 0 | 217 ms |

| Arquivo | Testes | Passaram |
|---|---|---|
| `test/clientes.test.js` | 3 | 3 |
| `test/api.test.js` | 12 | 12 |
| `test/index.test.js` | 1 | 1 |

Os testes da API fazem pedidos HTTP reais ao servidor local, sem simulação.

## Falhas

Nenhuma.

## Cobertura

A cobertura de linhas não foi medida: nenhuma fonte define meta para ela.

## Verificação das metas

| ID | Esperado | Obtido | Evidência | Veredito |
|---|---|---|---|---|
| NFR1 | nenhuma dependência declarada | nenhuma | `package.json`, sem `dependencies` nem `devDependencies` | Met |
| NFR2 | `node:test`, um único comando, 100% passando | 16 de 16 | execução acima | Met |
| NFR3 | um teste por célula "sim" da tabela | 10 de 10 células | tabela abaixo | Met |
| NFR4 | só nomes inventados e emails de `example.com` | nenhum dado real | leitura de `src/` e `test/` | Met |
| TC-1 (suíte existente) | testes existentes continuam passando | não havia testes antes; os 16 atuais passam | execução acima | Met |

### Células do NFR3

| Operação | Caso | Teste em `test/api.test.js` |
|---|---|---|
| Criar | sucesso | criar com dados válidos responde 201 e ignora o id enviado |
| Criar | dados inválidos | criar com dados inválidos responde 400 e não grava nada |
| Listar | sucesso | listar responde 200 com a lista vazia e depois com os dois clientes |
| Consultar por id | sucesso | buscar cliente existente responde 200 com os dados dele |
| Consultar por id | inexistente | buscar cliente inexistente ou com id não numérico responde 404 |
| Atualizar | sucesso | atualizar com PUT completo troca os dois campos e mantém o id |
| Atualizar | dados inválidos | atualizar só com o nome responde 400 e não muda o cliente |
| Atualizar | inexistente | atualizar cliente inexistente responde 404 com dados válidos e inválidos |
| Excluir | sucesso | excluir cliente existente responde 204 sem corpo e depois 404 |
| Excluir | inexistente | excluir cliente inexistente responde 404 e mantém os demais |
