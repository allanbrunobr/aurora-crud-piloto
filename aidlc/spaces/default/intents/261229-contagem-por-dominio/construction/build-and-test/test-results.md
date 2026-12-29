# Resultados de Build e Testes — Contagem de Clientes por Domínio de E-mail

Execução em 2026-12-29, por volta de 19:32 UTC, no Mac da Empresa, com Node.js v22.23.4. Código no commit `b6086e9`.

## Build

**Sucesso.** `node --check` terminou com código 0 em `src/index.js`, `src/api.js` e `src/clientes.js`. O projeto não tem compilação.

## Testes

| Comando | Total | Aprovados | Reprovados | Ignorados |
|---|---|---|---|---|
| `node --test test/clientes.test.js test/api.test.js` | 40 | 40 | 0 | 0 |
| `npm test` (suíte completa) | 41 | 41 | 0 | 0 |

Os 40 testes do primeiro comando também fazem parte da suíte completa. O teste a mais é o de `test/index.test.js`, que inicia `src/index.js` e passa por `src/api.js`, alterado neste trabalho.

### Testes novos

| Teste | Arquivo | Requisitos | Resultado |
|---|---|---|---|
| Responde 200 com a quantidade de cada domínio | `test/api.test.js` | FR1.1 | Aprovado |
| Começa vazia e acompanha as mudanças do cadastro | `test/api.test.js` | FR1.2, FR1.3 | Aprovado |
| Recusa outros métodos com 405 e não altera os clientes | `test/api.test.js` | Premissa dos requisitos, NFR2 | Aprovado |
| Começa vazia e acompanha criar, atualizar e excluir | `test/clientes.test.js` | FR1.2, FR1.3 | Aprovado |
| Separa o subdomínio do domínio principal | `test/clientes.test.js` | FR2.1 | Aprovado |
| Ignora a caixa e não muda o email guardado | `test/clientes.test.js` | FR2.2, NFR2 | Aprovado |

Os testes da API rodam em Node, com um servidor HTTP real em `127.0.0.1`. Não há comportamento de navegador neste trabalho.

### Testes que já existiam

A comparação entre os commits `ae0156d` e `b6086e9` mostra só linhas acrescentadas em `test/`: nenhum teste anterior foi alterado ou removido.

## Falhas

Nenhuma.

## Cobertura de linhas

Não foi medida. O plano não define meta de porcentagem.

## Target Verification Matrix

| Target ID | Source | Expected | Actual | Evidence | Owning Stage | Verdict |
|---|---|---|---|---|---|---|
| NFR1 | `requirements.md`, Requisitos não funcionais | Ao menos um teste por requisito funcional e `npm test` sem falhas | Cada FR tem teste; 41 de 41 aprovados | Tabelas de testes acima | build-and-test | Met |
| NFR2 | `requirements.md`, Requisitos não funcionais | Testes atuais passam sem alteração; e-mail guardado como foi escrito | 35 testes anteriores aprovados e sem alteração; teste da caixa aprovado | `npm test` e comparação entre os commits | build-and-test | Met |
| TC-SUITE | `code-generation-plan.md`, Testing Contract, `scope_floor` | Suíte existente continua passando | 35 de 35 aprovados | `npm test` | build-and-test | Met |
| TC-VOLUME | `code-generation-plan.md`, Testing Contract, `strategy_volume` | Um teste por requisito e um caminho feliz por componente | 6 testes novos, no cadastro e na API | Tabela de testes novos | build-and-test | Met |
