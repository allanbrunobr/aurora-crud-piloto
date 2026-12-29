# Instruções de Build — Verificação de Existência de Cliente

Fontes: `code-generation-plan.md`, `code-summary.md` e `unit-test-instructions.md`.

## Dependências

Nenhuma. O projeto usa só o que vem no Node.js 22 ou mais recente, então não há `npm install` a rodar.

## Ambiente

- `PORT` (opcional): porta da API, de 1 a 65535. Sem ela, a API usa a 3000.
- Não há arquivo de configuração, banco de dados nem outro serviço local.
- Os testes precisam de permissão para abrir portas em `127.0.0.1`.

## Build

Não há etapa de compilação: o Node.js executa os arquivos de `src/` como estão.

## Verificação

Na pasta do projeto:

```bash
npm test
```

O teste de `test/index.test.js` inicia `src/index.js` em um processo próprio e confirma que a API responde. Ele cumpre o papel da verificação de build. O resultado esperado é 35 testes, todos passando.

## Uso

```bash
npm start
```

Com a API no ar:

```bash
curl http://127.0.0.1:3000/clientes/1/existe
```

Os dados ficam só em memória: a API começa vazia e responde `{"existe":false}` até que o cliente 1 seja criado. Para encerrar, use Ctrl+C.

## Problemas comuns

| Sintoma | Causa | O que fazer |
|---|---|---|
| `/clientes/1/existe/` ou `/clientes/1/Existe` responde 404 | o caminho é comparado exatamente | usar `/clientes/1/existe` |
| `/clientes/1/existe` responde 405 | o método não é `GET` | usar `GET` |
| A resposta é `false` para um cliente criado antes | a API foi reiniciada, ou o id está escrito errado | criar o cliente de novo ou conferir o id |
| "A porta 3000 já está em uso" | outro programa usa a porta | iniciar com outra porta: `PORT=8080 npm start` |
| Testes da API falham com `EPERM` ou `EACCES` ao abrir a porta | o ambiente bloqueia portas locais | liberar portas locais em `127.0.0.1` |
