# Resultados de Build e Testes — Lista de Nomes dos Clientes

Execução em 2026-12-29, no Mac da Empresa, com Node.js v22.23.4. Código no commit `d2f0228`.

## Build

**Sucesso.** `node --check` terminou com código 0 em `src/index.js`, `src/api.js` e `src/clientes.js`. O projeto não tem compilação.

## Testes

| Comando | Total | Aprovados | Reprovados | Ignorados |
|---|---|---|---|---|
| `node --test test/clientes.test.js test/api.test.js` | 45 | 45 | 0 | 0 |
| `npm test` (suíte completa) | 46 | 46 | 0 | 0 |

Os 45 testes do primeiro comando também fazem parte da suíte completa. O teste a mais é o de `test/index.test.js`, que inicia `src/index.js` e passa pelo código alterado.

A suíte completa estava pendente desde a geração do código, porque uma regra da máquina usada naquela etapa a bloqueava e indicava o M1 Docker. No Mac da Empresa ela rodou sem bloqueio, em menos de 1 segundo; o M1 Docker não foi usado.

### Testes novos

| Teste | Arquivo | Requisitos | Resultado |
|---|---|---|---|
| Responde 200 só com os nomes, na ordem de criação | `test/api.test.js` | FR1.1, FR1.4 | Aprovado |
| Começa com a lista vazia e acompanha as mudanças do cadastro | `test/api.test.js` | FR1.2, FR1.5 | Aprovado |
| Recusa outros métodos com 405 e não altera os clientes | `test/api.test.js` | FR1.6, NFR2 | Aprovado |
| Começa vazia, acompanha o cadastro e mantém a posição ao atualizar | `test/clientes.test.js` | FR1.2, FR1.4, FR1.5 | Aprovado |
| Nomes repetidos saem um por cliente, na ordem de criação | `test/clientes.test.js` | FR1.3, FR1.4 | Aprovado |

Os testes da API rodam em Node, com um servidor HTTP real em `127.0.0.1`. Não há comportamento de navegador neste trabalho.

### Conferência por leitura

FR2.1: o `README.md` lista `GET /clientes/nomes` em "Rotas de consulta", com o formato, a ordem de criação e o tratamento de nomes repetidos.

### Testes que já existiam

A comparação entre os commits `6ea7a71` e `d2f0228` mostra só linhas acrescentadas em `test/`: nenhum dos 41 testes anteriores foi alterado ou removido.

## Falhas

Nenhuma.

## Cobertura de linhas

Não foi medida. O plano não define meta de porcentagem.

## Target Verification Matrix

| Target ID | Source | Expected | Actual | Evidence | Owning Stage | Verdict |
|---|---|---|---|---|---|---|
| NFR1 | `requirements.md`, Requisitos não funcionais | Ao menos um teste por requisito de FR1 e `npm test` sem falhas | FR1.1 a FR1.6 têm teste; 46 de 46 aprovados | Tabelas de testes acima e `cross-unit-traceability.md` | build-and-test | Met |
| NFR2 | `requirements.md`, Requisitos não funcionais | Testes atuais passam sem alteração | 41 testes anteriores aprovados e sem alteração | `npm test` e comparação entre os commits | build-and-test | Met |
| TC-SUITE | `code-generation-plan.md`, Testing Contract, `scope_floor` | Suíte existente continua passando | 41 de 41 aprovados | `npm test` | build-and-test | Met |
| TC-VOLUME | `code-generation-plan.md`, Testing Contract, `strategy_volume` | Um teste por requisito e um caminho feliz por componente | 5 testes novos, no cadastro e na API; FR2.1 conferido por leitura | Tabela de testes novos e conferência por leitura | build-and-test | Met |
