# Instruções de Teste — Contagem de Clientes por Domínio de E-mail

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
| `test/clientes.test.js` | Começa vazia e acompanha criar, atualizar e excluir | FR1.2, FR1.3 |
| `test/clientes.test.js` | Conta subdomínio em separado | FR2.1 |
| `test/clientes.test.js` | Ignora maiúsculas, sem mudar o e-mail guardado | FR2.2, NFR2 |
| `test/api.test.js` | Responde 200 com a quantidade de cada domínio | FR1.1 |
| `test/api.test.js` | Responde 200 com `{}` e acompanha as mudanças do cadastro | FR1.2, FR1.3 |
| `test/api.test.js` | Recusa outros métodos com 405 e `Allow: GET` | Premissa dos requisitos, NFR2 |

## Cobertura esperada

Cada requisito funcional tem ao menos um teste. Este plano não define meta de porcentagem de linhas. Os testes atuais precisam continuar passando sem alteração.

## Simulações

Nenhuma. Os testes do cadastro usam `criarCadastro()` diretamente; os da API sobem um servidor real em porta livre de `127.0.0.1`, com a função `iniciarApi` que já existe.

## Dados de teste

- Só nomes fictícios e domínios reservados para exemplos: `example.com`, `example.org` e subdomínios deles.
- Cada teste cria o próprio cadastro vazio; nada é compartilhado nem precisa ser limpo.
- A ordem dos domínios não é garantida: comparar objetos com `assert.deepEqual`, nunca o texto da resposta quando houver mais de um domínio.
