# Plano de Geração de Código — Lista de Nomes dos Clientes

## Summary

- Builds: a consulta `GET /clientes/nomes`, que responde 200 com a lista dos nomes, e a explicação dela no README
- Touches: `src/clientes.js`, `src/api.js`, `test/clientes.test.js`, `test/api.test.js` e `README.md`
- Tests: 5 testes novos: 2 do cadastro e 3 da API por HTTP

## Contexto

- Entrada: `requirements.md` (FR1.1 a FR1.6, FR2.1, NFR1 e NFR2). Não há histórias de usuário neste plano; cada passo aponta para os requisitos que atende.
- Código existente em Node.js 22 ou mais novo, com módulos ES e sem dependências externas.
- Banco de dados, telas, configuração e implantação não se aplicam. O cadastro fica em memória e nenhum campo novo é guardado.

## Decisões

- **Operação própria no cadastro.** `listarNomes()` devolve só os nomes. Extrair os nomes na API a partir de `listar()` também funcionaria, mas copiaria os clientes completos, com e-mail, sem necessidade.
- **Ordem.** É a do cadastro em memória, que já é a de criação. Atualizar um cliente regrava a mesma posição, então não é preciso ordenar.
- **Nomes repetidos.** Saem um por cliente, sem remover repetições.
- **Caminho.** É reconhecido antes do padrão `/clientes/{id}`, ao lado dos outros caminhos fixos.
- **Outros métodos.** O 405 com `Allow: GET` já vem da estrutura atual da API.
- **README.** É alterado porque o FR2.1 pede; muda só a seção "Rotas de consulta".

## Passos

- [x] **Step 1: Conferir os testes atuais.** Rodar o comando de `unit-test-instructions.md` antes de mudar o código e confirmar que tudo passa. (NFR2)
- [x] **Step 2: Listar os nomes no cadastro.** Em `src/clientes.js`, acrescentar `listarNomes()` depois de `listar()`. Devolve uma lista nova com o nome de cada cliente, na ordem de criação, ou `[]` com o cadastro vazio. (FR1.1 a FR1.5)
- [x] **Step 3: Testar o cadastro.** Em `test/clientes.test.js`, acrescentar e rodar 2 testes:
  - a lista começa vazia e acompanha criar, atualizar e excluir; o cliente atualizado mantém a posição (FR1.2, FR1.4, FR1.5);
  - nomes repetidos saem um por cliente, na ordem de criação, e não na alfabética (FR1.3, FR1.4).
- [x] **Step 4: Expor a consulta na API.** Em `src/api.js`, acrescentar `rotasDosNomes(cadastro)`, só com `GET`, e reconhecer `/clientes/nomes` em `encontrarRotas` junto dos caminhos fixos, antes do padrão por id. (FR1.1, FR1.6)
- [x] **Step 5: Testar a API.** Em `test/api.test.js`, acrescentar e rodar 3 testes por HTTP:
  - 200, tipo JSON e uma lista só com os textos dos nomes, na ordem de criação (FR1.1, FR1.4);
  - 200 com `[]` sem clientes e, depois, a lista acompanha criar, atualizar e excluir (FR1.2, FR1.5);
  - `POST`, `PUT` e `DELETE` respondem 405 com `Allow: GET` e não alteram os clientes (FR1.6, NFR2).
- [x] **Step 6: Explicar no README.** Em `README.md`, acrescentar um item sobre `GET /clientes/nomes` na seção "Rotas de consulta", com o formato da resposta, a ordem de criação e o tratamento de nomes repetidos. (FR2.1)

A suíte completa (`npm test`) fica para Build and Test: uma regra desta máquina bloqueia suítes aqui e indica o M1 Docker. A configuração dos testes já existe (`node --test`) e não muda. (NFR1, NFR2)

## Rastreabilidade

| Requisito | Passos |
|---|---|
| FR1.1 | 2, 4, 5 |
| FR1.2 | 2, 3, 5 |
| FR1.3 | 2, 3 |
| FR1.4 | 2, 3, 5 |
| FR1.5 | 2, 3, 5 |
| FR1.6 | 4, 5 |
| FR2.1 | 6 |
| NFR1 | 3, 5; suíte completa em Build and Test |
| NFR2 | 1, 3, 5; suíte completa em Build and Test |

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
