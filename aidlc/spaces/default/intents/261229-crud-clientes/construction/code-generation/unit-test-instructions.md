# Instruções de Teste — Cadastro de Clientes

## Preparação

- Node.js 22 ou mais recente. Não há nada a instalar.
- O executor é o `node:test`, com `node:assert/strict`. Não há arquivo de configuração.

## Como rodar

Na pasta do projeto:

```bash
M5_LEVE=1 node --test
```

O projeto tem um único componente, então este comando roda exatamente os três arquivos de `test/`. O prefixo `M5_LEVE=1` libera a checagem leve na máquina de desenvolvimento; em outra máquina, ele não tem efeito.

## O que se espera

- 16 testes, 100% passando: 3 em `test/clientes.test.js`, 12 em `test/api.test.js` e 1 em `test/index.test.js`.
- Não há meta de cobertura de linhas. O mínimo é a tabela do requisito NFR3: sucesso, dados inválidos e cliente inexistente em cada operação onde o caso pode ocorrer. Os testes de email repetido e o de inicialização vão além dessa tabela.

## Simulações

Nenhuma. Os testes da API sobem o servidor real em `127.0.0.1`, em uma porta livre escolhida pelo sistema, e fazem os pedidos com o `fetch` do Node.js. O teste de inicialização executa `src/index.js` em um processo próprio e o encerra ao final. O ambiente precisa permitir abrir portas locais.

## Dados de teste

- Cada teste cria o próprio cadastro vazio e o próprio servidor, e fecha o servidor ao terminar. Nenhum teste depende de outro.
- Somente nomes inventados e emails de `example.com`.
