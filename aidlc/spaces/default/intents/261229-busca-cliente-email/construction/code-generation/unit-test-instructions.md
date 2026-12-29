# Instruções de Teste — Busca de Clientes por E-mail

## Preparação

- Node.js 22 ou mais recente. Não há nada a instalar.
- O executor é o `node:test`, com `node:assert/strict`. Não há arquivo de configuração.

## Como rodar

Na pasta do projeto:

```bash
M5_LEVE=1 node --test
```

O projeto tem um único componente, então este comando roda exatamente os três arquivos de `test/`: `api.test.js`, `clientes.test.js` e `index.test.js`. O prefixo `M5_LEVE=1` libera a checagem leve na máquina de desenvolvimento; em outra máquina, ele não tem efeito.

## O que se espera

- 25 testes, 100% passando: os 16 atuais, sem alteração, e 9 novos.
- Por arquivo: 5 em `test/clientes.test.js`, 19 em `test/api.test.js` e 1 em `test/index.test.js`.
- Não há meta de cobertura de linhas. O mínimo é um teste por requisito de FR1 a FR3 (NFR1), com todos os casos da tabela de critérios de aceite.

## Simulações

Nenhuma. Os testes da API sobem o servidor real em `127.0.0.1`, em uma porta livre escolhida pelo sistema, e fazem os pedidos com o `fetch` do Node.js. O ambiente precisa permitir abrir portas locais.

## Dados de teste

- Cada teste cria o próprio cadastro e o próprio servidor, e fecha o servidor ao terminar. Nenhum teste depende de outro.
- Os testes da busca usam os dois clientes dos critérios de aceite: 1, `Ana.Ficticia@example.com`, e 2, `bia+teste@example.com`.
- Os endereços da busca são escritos por extenso, já codificados. Montá-los com uma função de codificação esconderia o caso do `+` sem codificar.
- Somente nomes inventados e e-mails de `example.com`.
