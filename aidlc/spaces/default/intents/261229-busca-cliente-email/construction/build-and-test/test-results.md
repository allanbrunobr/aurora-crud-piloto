# Resultado dos Testes — Busca de Clientes por E-mail

Execução de 2026-12-29, pouco antes de 13:01:54Z, dentro do sandbox, com Node.js v22.23.4.

## Build

Sucesso. Não há compilação. A inicialização de `src/index.js` foi confirmada pelo teste `index.js inicia a API na porta de PORT e responde aos pedidos`.

## Testes

Comando, vindo de `unit-test-instructions.md`: `M5_LEVE=1 node --test`

| Total | Passaram | Falharam | Cancelados | Pulados | Duração |
|---|---|---|---|---|---|
| 25 | 25 | 0 | 0 | 0 | 345 ms |

| Arquivo | Testes | Passaram | Novos |
|---|---|---|---|
| `test/clientes.test.js` | 5 | 5 | 2 |
| `test/api.test.js` | 19 | 19 | 7 |
| `test/index.test.js` | 1 | 1 | 0 |

Os testes da API fazem pedidos HTTP reais ao servidor local, sem simulação, a partir do Node.js.

## Falhas

Nenhuma.

## Cobertura

A cobertura de linhas não foi medida: nenhuma fonte define meta para ela.

## Verificação das metas

| ID | Esperado | Obtido | Evidência | Veredito |
|---|---|---|---|---|
| NFR1 | um teste por requisito de FR1 a FR3 e 100% passando | 10 de 10 requisitos com teste; 25 de 25 passando | execução acima e tabela abaixo | Met |
| NFR2 | `package.json` sem dependências | nenhuma; arquivo igual ao do commit `0dc3f9b` | leitura do arquivo e `git diff` | Met |
| NFR3 | só nomes inventados e e-mails de `example.com` | nenhum dado real | leitura de `src/`, `test/` e `README.md` | Met |
| TC-1 (suíte existente) | os 16 testes anteriores continuam passando | 16 de 16, sem nenhuma linha removida ou alterada nos testes | execução acima e `git diff` contra `0dc3f9b` | Met |

O commit `0dc3f9b` é o último antes deste trabalho.

### Critérios de aceite

| Requisito | Pedido | Teste em `test/api.test.js` |
|---|---|---|
| FR1.1 | e-mail como está no cadastro | buscar por email cadastrado responde 200 só com esse cliente |
| FR1.2 | outra caixa; só parte do e-mail | buscar por email ignora a caixa e exige o email completo |
| FR1.3 | e-mail desconhecido | buscar por email desconhecido responde 200 com lista vazia |
| FR1.4, FR1.5, FR2.1 | espaços nas pontas; `+` codificado e sem codificar | buscar por email remove espaços das pontas e só aceita "+" codificado |
| FR2.1, FR2.3 | vazio, só espaço ou fora do formato | buscar por email vazio ou fora do formato responde 400 |
| FR2.2, FR2.3 | `email` repetido | buscar com o parâmetro email repetido responde 400 |
| FR3.1, FR3.2 | sem `email`; com outros parâmetros | listar sem o parâmetro email traz todos e ignora outros parâmetros |
