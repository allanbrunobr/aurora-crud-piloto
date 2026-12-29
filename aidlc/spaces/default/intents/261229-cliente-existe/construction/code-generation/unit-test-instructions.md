# Instruções de Teste — Verificação de Existência de Cliente

## Preparação

- Node.js 22 ou mais recente. Não há nada a instalar.
- O executor é o `node:test`, com `node:assert/strict`. Não há arquivo de configuração.

## Como rodar

Na pasta do projeto:

```bash
node --test test/clientes.test.js test/api.test.js
```

O comando roda só os dois arquivos ligados a esta mudança. A suíte completa, com `test/index.test.js`, fica para a etapa Build and Test.

## O que se espera

- Antes da mudança: 29 testes passando.
- Depois: 34 testes, 100% passando: os 29 atuais, sem alteração, e 5 novos.
- Por arquivo: 7 em `test/clientes.test.js` e 27 em `test/api.test.js`.
- Não há meta de cobertura de linhas. O mínimo é um teste por requisito de FR1 a FR3 (NFR1), com todos os casos da tabela de critérios de aceite.

## Simulações

Nenhuma. Os testes da API sobem o servidor real em `127.0.0.1`, em uma porta livre escolhida pelo sistema, e fazem os pedidos com o `fetch` do Node.js. O ambiente precisa permitir abrir portas locais.

## Dados de teste

- Cada teste cria o próprio cadastro e o próprio servidor, e fecha o servidor ao terminar. Nenhum teste depende de outro.
- Somente nomes inventados e e-mails de `example.com`.
