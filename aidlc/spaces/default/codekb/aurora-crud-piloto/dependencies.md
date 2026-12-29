# Dependências

## Dependências externas

Nenhum pacote de terceiros: `package.json` não declara `dependencies` nem `devDependencies`, e não há lockfile.

Módulos nativos do Node.js em uso:

| Módulo | Onde |
|---|---|
| `node:http` | `src/api.js` |
| `node:test`, `node:assert/strict` | todos os testes |
| `node:events` | `test/api.test.js`, `test/index.test.js` |
| `node:child_process`, `node:net`, `node:url` | `test/index.test.js` |

## Dependências internas

```text
src/index.js            -> src/api.js
src/api.js              -> src/clientes.js
src/clientes.js         -> (nenhuma)
test/index.test.js      -> src/index.js (iniciado como processo)
test/api.test.js        -> src/api.js
test/clientes.test.js   -> src/clientes.js
```

Não há dependência circular. O repositório tem um único pacote, portanto não há dependências entre pacotes.
