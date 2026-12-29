# Rastreabilidade Final — Contagem de Clientes por Domínio de E-mail

**Resultado: aprovado.** Os 7 requisitos rastreados estão cobertos. Este trabalho não foi dividido em unidades.

| ID | Coberto | Etapa | Arquivo | Teste que comprova |
|---|---|---|---|---|
| FR1.1 | Sim | code-generation | `src/api.js` | `test/api.test.js`: responde 200 com a quantidade de cada domínio |
| FR1.2 | Sim | code-generation | `src/clientes.js` | `test/api.test.js` e `test/clientes.test.js`: começa vazia |
| FR1.3 | Sim | code-generation | `src/clientes.js` | `test/api.test.js` e `test/clientes.test.js`: acompanha as mudanças |
| FR2.1 | Sim | code-generation | `src/clientes.js` | `test/clientes.test.js`: separa o subdomínio |
| FR2.2 | Sim | code-generation | `src/clientes.js` | `test/clientes.test.js`: ignora a caixa |
| NFR1 | Sim | code-generation | `test/clientes.test.js` | `npm test`: 41 de 41 aprovados |
| NFR2 | Sim | code-generation | `test/api.test.js` | `npm test`: testes anteriores aprovados e sem alteração |

## Elementos sem cobertura

Nenhum.
