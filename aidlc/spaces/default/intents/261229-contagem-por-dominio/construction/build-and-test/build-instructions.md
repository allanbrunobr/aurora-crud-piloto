# Instruções de Build — Contagem de Clientes por Domínio de E-mail

Baseadas em `code-generation-plan.md`, `code-summary.md` e `unit-test-instructions.md`.

## Preparação

- Node.js 22 ou mais novo (`node --version`).
- Não há dependências para instalar, serviços locais nem arquivos de configuração.

## Build

O projeto é JavaScript executado direto pelo Node.js: não há compilação nem empacotamento. A verificação equivalente é conferir a sintaxe dos arquivos, na raiz do projeto:

```bash
node --check src/index.js
node --check src/api.js
node --check src/clientes.js
```

Cada comando termina com código 0 e sem saída quando o arquivo está correto.

## Testes

| Objetivo | Comando |
|---|---|
| Testes dos arquivos alterados | `node --test test/clientes.test.js test/api.test.js` |
| Todos os testes | `npm test` |

## Problemas comuns

- **Falha ao abrir porta (`EPERM` ou `EACCES` em `listen`)**: os testes da API abrem portas livres em `127.0.0.1`; o ambiente precisa permitir isso.
- **Erro de sintaxe ou de importação**: confira se a versão do Node.js é 22 ou mais nova.
