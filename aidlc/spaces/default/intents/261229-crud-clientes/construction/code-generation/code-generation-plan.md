# Plano de Geração de Código — Cadastro de Clientes da Aurora Simulada

## Summary

- Builds: API HTTP em Node.js, sem dependências, para criar, consultar, atualizar e excluir clientes em memória
- Touches: `package.json`, `src/` (3 arquivos) e `test/` (3 arquivos)
- Tests: 16 testes com `node:test`: 3 das regras de clientes, 12 da API por HTTP e 1 da inicialização

## Origem

O trabalho vem de `inception/requirements-analysis/requirements.md`. Não há histórias de usuário nem divisão em unidades neste plano, então cada passo aponta para os requisitos que atende.

## Estrutura

| Arquivo | Responsabilidade |
|---|---|
| `package.json` | módulos ES, scripts `start` e `test`, versão mínima do Node.js, nenhuma dependência |
| `src/clientes.js` | validação, regra de email único, `id` sequencial e armazenamento em memória |
| `src/api.js` | rotas HTTP, leitura do JSON, códigos de resposta e corpo de erro |
| `src/index.js` | inicia a API em `127.0.0.1`, porta 3000 ou a da variável `PORT` |
| `test/clientes.test.js` | testes das regras, sem HTTP |
| `test/api.test.js` | testes das operações por HTTP, em porta livre escolhida pelo sistema |
| `test/index.test.js` | teste que inicia `src/index.js` em um processo próprio, em porta livre, e o encerra ao final |

`README.md` e `.gitignore` não são alterados.

## Decisões de implementação

Os requisitos deixaram estes detalhes em aberto. A escolha de cada um é a mais simples que cumpre as regras confirmadas.

- **Espaços nas pontas** de `nome` e `email` são removidos antes de validar e gravar. Assim, `" ana@example.com "` não contorna o bloqueio de email repetido.
- **Email**: gravado e devolvido como enviado, sem os espaços das pontas; a comparação ignora maiúsculas. O formato aceito é uma parte, um único `@`, e um domínio com ponto, sem espaços.
- **Ordem das verificações** ao atualizar: cliente inexistente (404), depois dados inválidos (400), depois email repetido (409).
- **Campos extras** no corpo, incluindo `id`, são ignorados ao criar e ao atualizar.
- **`id` de cliente excluído** não é reutilizado.
- **Caminho desconhecido** responde 404; **método não suportado** em um caminho existente, como `PATCH`, responde 405 com o cabeçalho `Allow`.
- **Corpo acima de 100 KB** responde 413, para que um pedido não ocupe a memória sem limite.
- **Falha inesperada** responde 500 com mensagem genérica, e o detalhe vai para o log do servidor.
- **Acesso só local**: a API escuta em `127.0.0.1`, porque não há controle de acesso.
- **Versão mínima do Node.js**: 22, a versão em que o projeto é testado.

## Steps

- [x] **Step 1**: criar `package.json` com `"type": "module"`, `"private": true`, `engines.node` `>=22` e os scripts `start` (`node src/index.js`) e `test` (`node --test`), sem `dependencies` nem `devDependencies`. O executor de testes é o do próprio Node.js; confirmar que o comando de `unit-test-instructions.md` está pronto para uso. (NFR1, NFR2)
- [x] **Step 2**: criar `src/clientes.js` com o cliente (`id`, `nome`, `email`), a validação, a regra de email único e as operações criar, listar, buscar, atualizar e excluir em memória. Cada cadastro criado é independente, para os testes não dividirem dados. (FR1.2, FR1.3, FR3.2, FR5.1, FR5.3)
- [x] **Step 3**: criar `test/clientes.test.js` e rodar os 3 testes: `id` sequencial, ignorado quando enviado e não reutilizado após exclusão; recusa de cada tipo de dado inválido; email repetido com outra caixa ou com espaços nas pontas, e atualização mantendo o próprio email. (FR1.2, FR1.3, FR5.1, FR5.3)
- [x] **Step 4**: criar `src/api.js` com as rotas `POST /clientes`, `GET /clientes`, `GET /clientes/:id`, `PUT /clientes/:id` e `DELETE /clientes/:id`, e as respostas de erro em JSON com o campo `erro` em português. (FR1.1, FR2.1, FR2.2, FR3.1, FR4.1, FR5.1, FR5.2, FR5.3, FR5.4)
- [x] **Step 5**: criar `src/index.js`, que inicia a API, informa o endereço no console e encerra com mensagem clara quando `PORT` é inválida ou a porta está ocupada. (NFR2)
- [x] **Step 6**: criar `test/api.test.js` e rodar os 12 testes da tabela abaixo. (NFR2, NFR3, NFR4)
- [x] **Step 7**: criar `test/index.test.js`, que inicia `src/index.js` em uma porta livre, confirma que a API responde e encerra o processo, e rodar os três arquivos de teste juntos. (NFR2)

### Testes da API (Step 6)

| # | Teste | Requisitos |
|---|---|---|
| 1 | Criar com dados válidos: 201, `id` 1, `id` enviado ignorado | FR1.1, FR1.3 |
| 2 | Criar com dados inválidos (sem email, nome em branco, JSON malformado): 400, nada gravado | FR5.1, FR5.4 |
| 3 | Listar: vazio e depois com dois clientes, 200 | FR2.1 |
| 4 | Buscar cliente existente: 200 | FR2.2 |
| 5 | Buscar cliente inexistente e `/clientes/abc`: 404 | FR5.2 |
| 6 | Atualizar com `PUT` completo: 200, dois campos trocados, `id` mantido | FR3.1 |
| 7 | Atualizar com dados inválidos (só nome): 400, cliente sem mudança | FR3.2, FR5.1 |
| 8 | Atualizar cliente inexistente, com dados válidos e inválidos: 404 | FR5.2 |
| 9 | Excluir cliente existente: 204 sem corpo, depois 404 | FR4.1 |
| 10 | Excluir cliente inexistente: 404 | FR5.2 |
| 11 | Email repetido ao criar e ao atualizar: 409, nada gravado | FR5.3 |
| 12 | Caminho desconhecido: 404; `PATCH`: 405; ambos com `erro` | FR5.4 |

## Testing Contract

```json
{
  "version": 1,
  "methodology": "test-after",
  "source": "org",
  "ordering": "implement each applicable testable layer, then write and run that layer's tests.",
  "scope": "poc",
  "test_strategy": "minimal",
  "project_type": "greenfield",
  "applicable_notes": [
    {
      "layer": "org",
      "text": "We treat tests as a first-class deliverable in every Bolt. The specific\nmethodology (TDD, BDD, ATDD, or classic test-after) is affirmed at\npractices-discovery and recorded in `team.md` under this heading with explicit\n`Methodology` and `Ordering` fields; Code Generation resolves those fields\nindependently from coverage, tooling, and scope notes.\n\nWhen no posture has been affirmed, our default per scope is:\n- **Methodology**: test-after\n- **Ordering**: implement each applicable testable layer, then write and run\n  that layer's tests.\n- `mvp`, `enterprise`, `feature`, `infra` add an 80% line-coverage\n  floor and CI execution before merge.\n- `bugfix`, `security-patch` add a targeted regression for the specific\n  bug/vulnerability and require the existing suite to remain green.\n- `express` uses the Minimal strategy: requirement-driven unit tests (one per\n  requirement, with a happy-path floor per component); existing tests remain\n  green.\n- `poc`, `refactor`, `workshop`, `classic` add no extra new-test floor and require the\n  existing suite to remain green.\n\nThe active `Test Strategy` still applies in every scope and determines test\nvolume/types. Scope floors are additive; they never reduce or replace the\nselected strategy.\n\nBuild and Test verifies defined coverage floors and affirmed quality targets;\nthey may not be weakened to make a step pass.\n\nAffirm a stricter posture in `team.md` if the team commits to one."
    }
  ],
  "obligations": {
    "strategy": "minimal",
    "strategy_volume": [
      "One verifiable test per requirement at the narrowest effective level.",
      "At least one happy-path unit test per component.",
      "Unit tests are the default; a bugfix/security scope floor may require an integration or E2E regression when that is the narrowest level that reproduces the defect."
    ],
    "scope_floor": [
      "Keep the existing test suite green.",
      "This scope adds no extra new-test floor beyond the selected test strategy."
    ],
    "combination_rule": "Apply every selected-strategy obligation and every scope-floor obligation; neither replaces the other, and a targeted scope regression may add the narrowest necessary test type beyond the strategy default."
  },
  "plan_profile": {
    "methodology": "test-after",
    "runner_step": "Bootstrap the minimal test runner/configuration and record the exact unit-scoped command.",
    "runner_ready_before_first_test": true,
    "testable_layers": [
      "Data model / database behavior",
      "Repository / data access",
      "Business logic",
      "API / endpoint",
      "Frontend behavior"
    ],
    "steps": [
      "Project structure and production configuration skeleton.",
      "Bootstrap the minimal test runner/configuration and record the exact unit-scoped command.",
      "Data model / database behavior - implement.",
      "Data model / database behavior - write and run its tests after implementation.",
      "Repository / data access - implement.",
      "Repository / data access - write and run its tests after implementation.",
      "Business logic - implement.",
      "Business logic - write and run its tests after implementation.",
      "API / endpoint - implement.",
      "API / endpoint - write and run its tests after implementation.",
      "Frontend behavior - implement.",
      "Frontend behavior - write and run its tests after implementation.",
      "Environment/build configuration.",
      "Documentation and traceability."
    ]
  },
  "input_sha256": "sha256:8ea1ef920e68ca73437a39f413355d71d0d909a57d5d857da31deb5d9355e261",
  "contract_sha256": "sha256:615d0f211ddcd07aebccb0dd6a68c9e4b811c5fab93b04a37004687ace5379de"
}
```
