# Instruções de Build — Cadastro de Clientes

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
M5_LEVE=1 node --test
```

O teste de `test/index.test.js` inicia `src/index.js` em um processo próprio e confirma que a API responde. Ele cumpre o papel da verificação de build. O resultado esperado é 16 testes, todos passando.

## Uso

```bash
npm start
```

A API informa o endereço no console, por exemplo `http://127.0.0.1:3000/clientes`. Para encerrar, use Ctrl+C. Os dados se perdem ao encerrar.

## Problemas comuns

| Sintoma | Causa | O que fazer |
|---|---|---|
| "A porta 3000 já está em uso" | outro programa usa a porta | iniciar com outra porta: `PORT=8080 npm start` |
| "PORT inválida" | `PORT` não é um inteiro de 1 a 65535 | corrigir o valor |
| Testes da API falham com `EPERM` ou `EACCES` ao abrir a porta | o ambiente bloqueia portas locais | liberar portas locais em `127.0.0.1` |
| O comando de testes é barrado antes de rodar | proteção da máquina contra suítes pesadas | usar o prefixo `M5_LEVE=1`, como acima |
