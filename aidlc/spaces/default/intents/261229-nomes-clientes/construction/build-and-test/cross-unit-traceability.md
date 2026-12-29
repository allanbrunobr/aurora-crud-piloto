# Rastreabilidade Final — Lista de Nomes dos Clientes

**Resultado: aprovado.** Os 9 requisitos rastreados estão cobertos. Este trabalho não foi dividido em unidades.

| ID | Coberto | Etapa | Arquivo | O que comprova |
|---|---|---|---|---|
| FR1.1 | Sim | code-generation | `src/api.js` | `test/api.test.js`: responde 200 só com os nomes |
| FR1.2 | Sim | code-generation | `src/clientes.js` | `test/api.test.js` e `test/clientes.test.js`: começa vazia |
| FR1.3 | Sim | code-generation | `src/clientes.js` | `test/clientes.test.js`: nomes repetidos saem um por cliente |
| FR1.4 | Sim | code-generation | `src/clientes.js` | `test/api.test.js` e `test/clientes.test.js`: ordem de criação e posição mantida ao atualizar |
| FR1.5 | Sim | code-generation | `src/clientes.js` | `test/api.test.js` e `test/clientes.test.js`: acompanha as mudanças |
| FR1.6 | Sim | code-generation | `src/api.js` | `test/api.test.js`: recusa outros métodos com 405 |
| FR2.1 | Sim | code-generation | `README.md` | Conferência por leitura |
| NFR1 | Sim | code-generation | `test/clientes.test.js` | `npm test`: 46 de 46 aprovados |
| NFR2 | Sim | code-generation | `test/api.test.js` | `npm test`: 41 testes anteriores aprovados e sem alteração |

## Elementos sem cobertura

Nenhum.
