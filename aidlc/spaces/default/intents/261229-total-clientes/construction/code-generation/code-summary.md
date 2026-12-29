# Resumo do Código — Total de Clientes da Aurora Simulada

`GET /clientes/total` responde 200 com `{"total": N}`, em que N é a quantidade de clientes cadastrados.

## Arquivos alterados

| Arquivo | Mudança |
|---|---|
| `src/clientes.js` | nova operação `contar()` |
| `src/api.js` | grupo `rotasDoTotal`, só com `GET`; `encontrarRotas` reconhece `/clientes/total` antes do padrão por id |
| `test/clientes.test.js` | 1 teste novo |
| `test/api.test.js` | 4 testes novos e o auxiliar `conferirTotal` |

Só houve acréscimos. Os testes atuais, `package.json`, `README.md` e `.gitignore` não mudaram.

## Decisões

- `contar()` devolve o tamanho do `Map` interno, sem copiar os clientes.
- O 405 com `Allow: GET` vem do tratamento que já existia para métodos não suportados.
- Os testes da API comparam o texto exato da resposta, então um campo a mais ou um número em texto os faria falhar.

## Testes

Comando: `node --test test/clientes.test.js test/api.test.js`

| Quando | Testes | Passaram | Falharam |
|---|---|---|---|
| Antes da mudança | 24 | 24 | 0 |
| Depois da mudança | 29 | 29 | 0 |

FR3.1 e FR3.2 são cobertos pelos testes que já existiam.

## Não executado nesta etapa

- `test/index.test.js` (1 teste): a suíte completa, com 30 testes, fica para a etapa Build and Test.

## Sem teste automatizado

- `HEAD /clientes/total`: pelo tratamento existente, deve responder 405 sem corpo, mas nenhum teste cobre esse caso.
- Variações do caminho, como `/clientes/total/` e `/clientes/Total`: nenhum teste novo as cobre; o código compara o caminho exato.

## Desvios do plano

Nenhum.
