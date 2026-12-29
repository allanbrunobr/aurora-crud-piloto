# Plano de Geração de Código — Verificação de Existência de Cliente da Aurora Simulada

## Summary

- Builds: consulta de existência em `GET /clientes/{id}/existe`, sem mudar o restante da API
- Touches: `src/clientes.js`, `src/api.js`, `test/clientes.test.js` e `test/api.test.js`
- Tests: 5 testes novos com `node:test` (1 do cadastro e 4 da API por HTTP), somados aos 30 atuais: 35 no total

## Origem

O trabalho vem de `inception/requirements-analysis/requirements.md`. Não há histórias de usuário nem divisão em unidades, então cada passo aponta para os requisitos que atende.

## O que muda em cada arquivo

| Arquivo | Mudança |
|---|---|
| `src/clientes.js` | nova operação `existe(id)`, que devolve verdadeiro ou falso |
| `src/api.js` | novo grupo de rotas para `/clientes/{id}/existe`, só com `GET` |
| `test/clientes.test.js` | 1 teste novo |
| `test/api.test.js` | 4 testes novos |

`src/index.js`, `test/index.test.js`, `package.json`, `README.md` e `.gitignore` não são alterados. Os 30 testes atuais também não.

## Decisões de implementação

- **Consulta no cadastro**: `existe(id)` devolve `clientes.has(id)`. Usar `buscar(id)` e tratar o erro `inexistente` na API faria de uma resposta normal uma exceção.
- **Id inválido**: a conversão atual transforma em `NaN` todo id que não é inteiro positivo, e nenhum cliente tem esse id. A resposta `false` sai daí, sem regra nova. A conversão passa a servir às duas rotas, sem ser copiada.
- **Caminho exato**: `encontrarRotas` passa a aceitar o final `/existe` depois do id. Variações como `/clientes/1/existe/` e `/clientes/1/Existe` continuam respondendo 404. `/clientes/total/existe` responde `false`, porque `total` não é um id válido.
- **Outros métodos**: o novo grupo de rotas tem só `GET`; o 405 com `Allow: GET` sai do tratamento que já existe em `atender`. Em `HEAD`, o 405 vai sem corpo, como o protocolo HTTP exige.
- **Parâmetros**: `atender` já separa o caminho da query string, e a rota nova não lê a query string.

## Steps

- [x] **Step 1**: confirmar que o comando de `unit-test-instructions.md` roda e que os 29 testes atuais desses dois arquivos passam antes de qualquer mudança. (NFR1)
- [x] **Step 2**: em `src/clientes.js`, criar a operação `existe(id)`, que devolve se o `Map` interno tem o id. (FR1.1, FR1.2, FR1.3)
- [x] **Step 3**: em `test/clientes.test.js`, escrever e rodar o teste 1 da tabela abaixo. (FR1.1, FR1.2, FR1.3, NFR1, NFR3)
- [x] **Step 4**: em `src/api.js`, criar o grupo de rotas da existência, com `GET` respondendo 200 e `{ existe: cadastro.existe(id) }`, e reconhecer `/clientes/{id}/existe` em `encontrarRotas`. (FR1.1 a FR1.4, FR2.1, FR3.1)
- [x] **Step 5**: em `test/api.test.js`, escrever e rodar os testes 2 a 5 da tabela abaixo. (FR1.1 a FR2.1, NFR1, NFR3)
- [x] **Step 6**: rodar os testes dos dois arquivos, com 34 passando, e confirmar que `package.json` e os testes atuais não mudaram. (FR3.1, NFR1, NFR2)

### Testes novos

| # | Arquivo | Teste | Requisitos |
|---|---|---|---|
| 1 | `test/clientes.test.js` | `existe(id)` devolve `true` para um cliente cadastrado, e `false` para um id nunca cadastrado, para `NaN` e para um cliente excluído | FR1.1, FR1.2, FR1.3 |
| 2 | `test/api.test.js` | Cliente cadastrado: 200, corpo exatamente `{"existe":true}`; id 999 e cliente 1 depois de excluído: 200, corpo exatamente `{"existe":false}` | FR1.1, FR1.2 |
| 3 | `test/api.test.js` | Com o cliente 1 cadastrado, `/clientes/abc/existe` e `/clientes/0/existe`: 200, corpo exatamente `{"existe":false}` | FR1.3 |
| 4 | `test/api.test.js` | `/clientes/1/existe?email=ninguem@example.com`: 200, `{"existe":true}` | FR1.4 |
| 5 | `test/api.test.js` | `POST`, `PUT` e `DELETE` em `/clientes/1/existe`: 405, `Allow: GET`, JSON com `erro` preenchido, e a lista de clientes não muda | FR2.1 |

FR3.1 já é coberto pelos testes atuais, que incluem `GET /clientes/999` com 404.

## Testing Contract

```json
{
  "version": 1,
  "methodology": "test-after",
  "source": "org",
  "ordering": "implement each applicable testable layer, then write and run that layer's tests.",
  "scope": "poc",
  "test_strategy": "minimal",
  "project_type": "brownfield",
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
    "runner_step": "Verify the existing test runner/configuration and record the exact unit-scoped command.",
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
      "Verify the existing test runner/configuration and record the exact unit-scoped command.",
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
  "input_sha256": "sha256:04b9b96625a5fdb1ca6669f4c5c779aaa2bc58912cd9db366657d591f9f98c84",
  "contract_sha256": "sha256:c039c687da4f6501d518118720bb16501c074a1cc249b5a2ccada81243a04a32"
}
```
