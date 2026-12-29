# Dependencies

## External Dependencies

`package.json` não declara `dependencies` nem `devDependencies`, e não há lockfile.

Módulos nativos do Node.js:

| Módulo | Usado em |
|---|---|
| `node:http` | `src/api.js` |
| `node:test`, `node:assert/strict` | os três arquivos de `test/` |
| `node:events` | `test/api.test.js`, `test/index.test.js` |
| `node:child_process`, `node:net`, `node:url` | `test/index.test.js` |

## Internal Dependencies

| Arquivo | Depende de |
|---|---|
| `src/index.js` | `src/api.js` |
| `src/api.js` | `src/clientes.js` |
| `src/clientes.js` | nenhum |
| `test/api.test.js` | `src/api.js` |
| `test/clientes.test.js` | `src/clientes.js` |
| `test/index.test.js` | `src/index.js`, executado como processo filho |

Não há dependência circular nem dependência entre pacotes.

## External Services

Nenhum.
