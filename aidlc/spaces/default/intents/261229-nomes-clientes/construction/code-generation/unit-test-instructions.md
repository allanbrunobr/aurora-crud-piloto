# Instruções de Teste — Lista de Nomes dos Clientes

## Preparação

- Node.js 22 ou mais novo. Não há dependências para instalar.
- Os testes usam `node:test` e `node:assert/strict`. A configuração já existe e não muda.

## Como rodar os testes deste trabalho

Na raiz do projeto:

```bash
node --test test/clientes.test.js test/api.test.js
```

O comando já funciona antes da mudança: roda os testes atuais desses dois arquivos.

## Testes novos

| Arquivo | Teste | Requisitos |
|---|---|---|
| `test/clientes.test.js` | Começa vazia, acompanha criar, atualizar e excluir, e mantém a posição do cliente atualizado | FR1.2, FR1.4, FR1.5 |
| `test/clientes.test.js` | Repete o nome de cada cliente homônimo, na ordem de criação | FR1.3, FR1.4 |
| `test/api.test.js` | Responde 200 só com os nomes, na ordem de criação | FR1.1, FR1.4 |
| `test/api.test.js` | Responde 200 com `[]` e acompanha as mudanças do cadastro | FR1.2, FR1.5 |
| `test/api.test.js` | Recusa outros métodos com 405 e `Allow: GET` | FR1.6, NFR2 |

O FR2.1 (README) é conferido por leitura.

## Cobertura esperada

Cada requisito de FR1 tem ao menos um teste. Este plano não define meta de porcentagem de linhas. Os testes atuais precisam continuar passando sem alteração. A suíte completa (`npm test`) roda em Build and Test.

## Simulações

Nenhuma. Os testes do cadastro usam `criarCadastro()` diretamente; os da API sobem um servidor real em porta livre de `127.0.0.1`, com a função `iniciarApi` que já existe.

## Dados de teste

- Só nomes fictícios e domínios reservados para exemplos, como `example.com`.
- Clientes homônimos precisam de e-mails diferentes, porque o cadastro recusa e-mail repetido.
- Nos testes de ordem, criar primeiro um nome que viria depois na ordem alfabética.
- Cada teste cria o próprio cadastro vazio; nada é compartilhado nem precisa ser limpo.
