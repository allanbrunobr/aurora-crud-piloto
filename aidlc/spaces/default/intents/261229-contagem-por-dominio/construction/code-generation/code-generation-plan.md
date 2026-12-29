# Plano de Geração de Código — Contagem de Clientes por Domínio de E-mail

## Summary

- Builds: a consulta `GET /clientes/contagem-por-dominio`, que responde 200 com `{dominio: quantidade}`
- Touches: `src/clientes.js`, `src/api.js`, `test/clientes.test.js` e `test/api.test.js`
- Tests: 6 testes novos: 3 do cadastro e 3 da API por HTTP

## Contexto

- Entrada: `requirements.md` (FR1.1 a FR1.3, FR2.1, FR2.2, NFR1 e NFR2). Não há histórias de usuário neste plano; cada passo aponta para os requisitos que atende.
- Código existente em Node.js 22 ou mais novo, com módulos ES e sem dependências externas.
- Banco de dados, telas, configuração e implantação não se aplicam. O cadastro fica em memória e nenhum campo novo é guardado.

## Decisões

- **Cálculo a cada consulta.** O cadastro percorre os clientes e conta na hora. Manter um contador à parte exigiria atualizá-lo ao criar, atualizar e excluir, sem ganho para uma prova de conceito.
- **Domínio.** É o texto depois do `@`, em minúsculas. A validação existente garante um único `@` e um domínio com ponto, então a consulta não precisa validar de novo.
- **E-mail guardado.** Continua como foi escrito; as minúsculas valem só para a contagem.
- **Caminho.** É reconhecido antes do padrão `/clientes/{id}`, ao lado de `/clientes/total`.
- **Outros métodos e parâmetros.** O 405 com `Allow: GET` e o descarte de parâmetros já vêm da estrutura atual da API.
- **README.** Não será alterado, porque os requisitos não pedem.

## Passos

- [x] **Step 1: Conferir os testes atuais.** Rodar o comando de `unit-test-instructions.md` antes de mudar o código e confirmar que tudo passa. (NFR2)
- [x] **Step 2: Contar por domínio no cadastro.** Em `src/clientes.js`, acrescentar `contarPorDominio()` depois de `contar()`. Devolve um objeto novo com a quantidade de clientes de cada domínio, em minúsculas, ou `{}` com o cadastro vazio. (FR1.1, FR1.2, FR1.3, FR2.1, FR2.2)
- [x] **Step 3: Testar o cadastro.** Em `test/clientes.test.js`, acrescentar e rodar 3 testes:
  - a contagem começa vazia e acompanha criar, atualizar e excluir; o domínio sem clientes some (FR1.2, FR1.3);
  - subdomínio é contado em separado do domínio principal (FR2.1);
  - maiúsculas não diferenciam domínios, a chave sai em minúsculas e o e-mail guardado não muda (FR2.2, NFR2).
- [x] **Step 4: Expor a consulta na API.** Em `src/api.js`, acrescentar `rotasDaContagemPorDominio(cadastro)`, só com `GET`, e reconhecer `/clientes/contagem-por-dominio` em `encontrarRotas` antes do padrão por id. Ajustar o comentário existente para valer para os dois caminhos fixos. (FR1.1)
- [x] **Step 5: Testar a API.** Em `test/api.test.js`, acrescentar e rodar 3 testes por HTTP:
  - 200, tipo JSON e `{"example.com": 2, "example.org": 1}` com os três clientes do critério de aceitação (FR1.1);
  - 200 com `{}` sem clientes e, depois, a contagem acompanha criar, atualizar e excluir (FR1.2, FR1.3);
  - `POST`, `PUT` e `DELETE` respondem 405 com `Allow: GET` e não alteram os clientes (premissa dos requisitos, NFR2).
- [ ] **Step 6: Rodar todos os testes.** Executar `npm test` e confirmar que os testes atuais, sem alteração, e os novos passam. A configuração dos testes já existe (`node --test`) e não muda. (NFR1, NFR2)

## Rastreabilidade

| Requisito | Passos |
|---|---|
| FR1.1 | 2, 4, 5 |
| FR1.2 | 2, 3, 5 |
| FR1.3 | 2, 3, 5 |
| FR2.1 | 2, 3 |
| FR2.2 | 2, 3 |
| NFR1 | 3, 5, 6 |
| NFR2 | 1, 3, 5, 6 |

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
