# Plano de Geração de Código — Busca de Clientes por E-mail da Aurora Simulada

## Summary

- Builds: busca de cliente pelo e-mail completo em `GET /clientes?email=`, sem mudar a listagem atual
- Touches: `src/clientes.js`, `src/api.js`, `test/clientes.test.js` e `test/api.test.js`
- Tests: 9 testes novos com `node:test` (2 do cadastro e 7 da API por HTTP), somados aos 16 atuais: 25 no total

## Origem

O trabalho vem de `inception/requirements-analysis/requirements.md`. Não há histórias de usuário nem divisão em unidades, então cada passo aponta para os requisitos que atende.

## O que muda em cada arquivo

| Arquivo | Mudança |
|---|---|
| `src/clientes.js` | nova operação `buscarPorEmail(email)`, que devolve uma lista com zero ou um cliente |
| `src/api.js` | `GET /clientes` passa a ler o parâmetro `email` |
| `test/clientes.test.js` | 2 testes novos |
| `test/api.test.js` | 7 testes novos |

`src/index.js`, `test/index.test.js`, `package.json`, `README.md` e `.gitignore` não são alterados. Os 16 testes atuais também não.

## Decisões de implementação

- **Uma só regra de e-mail**: a remoção de espaços e o `FORMATO_EMAIL` usados ao criar um cliente viram uma função interna de `src/clientes.js`, usada também pela busca. Não há segunda expressão regular. A mensagem de erro do cadastro continua a mesma; a da busca fala em parâmetro, não em campo.
- **Uma só comparação**: a procura por e-mail sem diferenciar maiúsculas, hoje dentro de `exigirEmailLivre`, vira uma função interna usada pela busca e pelo bloqueio de e-mail repetido.
- **Leitura do endereço**: `URLSearchParams` sobre tudo o que vem depois do primeiro `?`. Ele já trata `%2B` como `+` e `+` como espaço. A separação do caminho continua como está.
- **Parâmetro ausente ou vazio**: sem `email`, a API lista todos; com `email` vazio, recusa com 400.
- **Parâmetro repetido**: recusado com 400 na API, mesmo quando os valores são iguais.
- **Outros caminhos e métodos**: o parâmetro `email` só vale em `GET /clientes`; nos demais, continua ignorado.

## Steps

- [x] **Step 1**: confirmar que o comando de `unit-test-instructions.md` roda e que os 16 testes atuais passam antes de qualquer mudança. (NFR1)
- [x] **Step 2**: em `src/clientes.js`, extrair a validação do e-mail e a procura por e-mail para funções internas e criar `buscarPorEmail(email)`: remove espaços das pontas, recusa com `ErroCliente` do tipo `invalido` o que estiver fora do formato e devolve uma lista com a cópia do cliente encontrado ou uma lista vazia. (FR1.1, FR1.2, FR1.3, FR1.4, FR2.1)
- [x] **Step 3**: em `test/clientes.test.js`, escrever e rodar os testes 1 e 2 da tabela abaixo. (FR1.1, FR1.2, FR1.3, FR1.4, FR2.1, NFR1, NFR3)
- [x] **Step 4**: em `src/api.js`, fazer `GET /clientes` ler o parâmetro `email`: ausente, lista todos; repetido, responde 400 com `erro`; informado uma vez, responde 200 com o resultado de `buscarPorEmail`. (FR1.1, FR1.3, FR1.5, FR2.1, FR2.2, FR2.3, FR3.1, FR3.2)
- [x] **Step 5**: em `test/api.test.js`, escrever e rodar os testes 3 a 9 da tabela abaixo. (FR1.1 a FR3.2, NFR1, NFR3)
- [x] **Step 6**: rodar a suíte completa, com 25 testes passando, e confirmar que `package.json` não mudou. (NFR1, NFR2)

### Testes novos

Nos testes da API, o cadastro tem os clientes dos critérios de aceite: 1, `Ana.Ficticia@example.com`, e 2, `bia+teste@example.com`. Os endereços são escritos nos testes exatamente como aparecem aqui, sem passar por uma função de codificação.

| # | Arquivo | Teste | Requisitos |
|---|---|---|---|
| 1 | `test/clientes.test.js` | Acha pelo e-mail completo com outra caixa e com espaços nas pontas, mantendo a grafia do cadastro; parte do e-mail ou e-mail desconhecido devolvem lista vazia; alterar o resultado não altera o cadastro | FR1.1, FR1.2, FR1.3, FR1.4 |
| 2 | `test/clientes.test.js` | Recusa e-mail ausente, vazio, só com espaços ou fora do formato | FR2.1 |
| 3 | `test/api.test.js` | `?email=Ana.Ficticia@example.com`: 200, só o cliente 1, com `id`, `nome` e `email` | FR1.1 |
| 4 | `test/api.test.js` | `?email=ANA.FICTICIA@EXAMPLE.COM` e `?email=ana.ficticia@example.com`: 200, só o cliente 1, com o `email` do cadastro; `?email=ficticia@example.com`: 200, lista vazia | FR1.2 |
| 5 | `test/api.test.js` | `?email=ninguem@example.com`: 200, lista vazia | FR1.3 |
| 6 | `test/api.test.js` | `?email=%20ana.ficticia@example.com%20`: cliente 1; `?email=bia%2Bteste@example.com`: cliente 2; `?email=bia+teste@example.com`: 400 | FR1.4, FR1.5, FR2.1 |
| 7 | `test/api.test.js` | `?email=`, `?email=%20` e `?email=ana`: 400, JSON com `erro` preenchido | FR2.1, FR2.3 |
| 8 | `test/api.test.js` | `?email=ana.ficticia@example.com&email=ninguem@example.com`: 400, JSON com `erro` preenchido | FR2.2, FR2.3 |
| 9 | `test/api.test.js` | Sem parâmetro e com `?nome=Ana`: 200, os dois clientes; `?nome=Ana&email=ninguem@example.com`: 200, lista vazia | FR3.1, FR3.2 |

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
