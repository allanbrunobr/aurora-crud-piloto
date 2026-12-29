# Resumo de Build e Testes — Verificação de Existência de Cliente

Fontes: `code-generation-plan.md`, `unit-test-instructions.md` e `code-summary.md`.

## Situação

- **Build**: sucesso; não há compilação nem dependências a instalar.
- **Testes**: 35 executados, 35 passaram: os 30 anteriores e 5 novos.
- **Requisitos**: 9 de 9 cobertos.

## Tipos de teste

| Tipo | Quantidade | Onde |
|---|---|---|
| Regras de clientes, sem HTTP | 7 | `test/clientes.test.js` |
| API por HTTP, com servidor real local | 27 | `test/api.test.js` |
| Inicialização do processo | 1 | `test/index.test.js` |

A estratégia de testes deste trabalho é a mínima, então não há instruções separadas de integração, desempenho ou segurança. Nenhuma fonte define metas para desempenho ou segurança.

## Cobertura esperada

Não há meta de cobertura de linhas. O mínimo exigido é um teste por requisito de FR1 a FR3 (NFR1), atendido por completo.

## Target Verification Matrix

| Target ID | Source | Expected | Actual | Evidence | Owning Stage | Verdict |
|---|---|---|---|---|---|---|
| NFR1 | `requirements.md`, NFR1 | um teste por requisito de FR1 a FR3 e 100% passando | 6 de 6 requisitos; 35 de 35 testes | `test-results.md`, Testes e Critérios de aceite | build-and-test | Met |
| NFR2 | `requirements.md`, NFR2 | nenhuma dependência declarada | nenhuma | `package.json` | build-and-test | Met |
| NFR3 | `requirements.md`, NFR3 | só dados inventados e `example.com` | nenhum dado real | busca em `src/`, `test/` e `README.md` | build-and-test | Met |
| TC-1 | `code-generation-plan.md`, Testing Contract | testes existentes continuam passando | 30 de 30, sem edição | `test-results.md`, Verificação das metas | build-and-test | Met |

## Prontidão

- **Para build**: sim.
- **Para testes**: sim.
- **Para publicação**: não se aplica. O plano não inclui publicação, e a API serve só para uso local com dados fictícios, porque não tem controle de acesso.

## Limitações conhecidas

Da verificação de existência, sem teste automatizado e conferidos só pela leitura do código:

- `HEAD /clientes/1/existe` responde 405 sem corpo, como FR2.1 prevê.
- `/clientes/1/existe/` e `/clientes/1/Existe` respondem 404.
- `/clientes/total/existe` responde 200 com `false`, porque `total` não é um id válido.

Dos documentos:

- O commit que trouxe o código também acrescentou ao `README.md` as rotas `/clientes/total` e `/clientes/{id}/existe`. O plano e o `code-summary.md` ainda dizem que o README não mudou. O texto novo do README está de acordo com o comportamento testado.
- Nenhuma etapa deste trabalho passou por revisão, porque as revisões estão desligadas a pedido do dono do produto.

Do cadastro, anteriores a este trabalho:

- `PORT` inválida, porta ocupada e as respostas 413 e 500 não têm teste automatizado.
- O teste de inicialização pode falhar raramente, se outro programa ocupar a porta livre antes da API.
