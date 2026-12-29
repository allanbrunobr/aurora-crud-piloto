# Resultados dos Testes — Total de Clientes

Fontes: `code-generation-plan.md`, `unit-test-instructions.md` e `code-summary.md`. Execução em 2026-12-29, com Node.js v22.23.4.

## Build

Sucesso. Não há compilação; `node --check src/index.js` terminou sem erro, e o teste de inicialização subiu a API em um processo próprio.

## Testes

| Comando | Total | Passaram | Falharam | Pulados |
|---|---|---|---|---|
| `node --test test/clientes.test.js test/api.test.js` | 29 | 29 | 0 | 0 |
| `npm test` (suíte completa) | 30 | 30 | 0 | 0 |

A suíte completa inclui os 29 testes do primeiro comando: são 30 testes ao todo, os 25 anteriores e 5 novos. Não houve falhas.

## Critérios de aceite

| Critério | Teste | Resultado |
|---|---|---|
| Três clientes: `{"total": 3}` | `total acompanha criação, atualização e exclusão de clientes` | passou |
| Cadastro vazio: `{"total": 0}` | `total com o cadastro vazio responde 200 com zero` | passou |
| Excluir o cliente 1 de três: 2 | `total acompanha criação, atualização e exclusão de clientes` | passou |
| Criar com dois cadastrados: 3 | `total acompanha criação, atualização e exclusão de clientes` | passou |
| Atualizar não muda o total | os testes `total acompanha…` e `contar acompanha…` | passou |
| `?email=ana@example.com` com dois clientes: 2 | `total ignora parâmetros, inclusive email` | passou |
| `POST`, `PUT` e `DELETE`: 405, `Allow: GET`, `erro` preenchido, nada alterado | `total recusa outros métodos com 405 e não altera os clientes` | passou |
| `GET /clientes/abc`: 404 | `buscar cliente inexistente ou com id não numérico responde 404` | passou |
| Os 25 testes atuais, sem alteração | suíte completa | passou |

## Verificação das metas

| Meta | Resultado | Evidência | Veredito |
|---|---|---|---|
| NFR1 | 7 de 7 requisitos com teste; 30 de 30 testes passando | tabelas acima | Met |
| NFR2 | nenhuma dependência declarada | `package.json`, sem mudança | Met |
| NFR3 | só nomes inventados e e-mails de `example.com` | busca por e-mails e leitura de `src/`, `test/` e `README.md` | Met |
| TC-1 | 25 de 25 testes anteriores passando, sem edição | suíte completa e `git diff` de `test/` | Met |

## Cobertura de linhas

Não medida. Nenhuma fonte define meta.
