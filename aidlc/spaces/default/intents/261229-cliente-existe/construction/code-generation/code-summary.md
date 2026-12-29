# Resumo do Código — Verificação de Existência de Cliente da Aurora Simulada

`GET /clientes/{id}/existe` responde 200 com `{"existe":true}` ou `{"existe":false}`. O restante da API não mudou.

## Arquivos alterados

| Arquivo | Mudança |
|---|---|
| `src/clientes.js` | operação `existe(id)`, que consulta o `Map` interno |
| `src/api.js` | grupo de rotas `rotasDaExistencia`, só com `GET`, e reconhecimento do final `/existe` em `encontrarRotas` |
| `test/clientes.test.js` | 1 teste novo |
| `test/api.test.js` | 4 testes novos e a função auxiliar `conferirExistencia` |

Nenhum arquivo foi criado fora da pasta deste trabalho. `package.json`, `README.md` e `.gitignore` não mudaram.

## Decisões

- Uma única expressão reconhece `/clientes/{id}` e `/clientes/{id}/existe`, e a conversão do id serve às duas rotas.
- Um id que não é inteiro positivo vira `NaN`, que nenhum cliente possui; por isso a resposta é `false`, sem regra nova.
- Os testes da API comparam o texto da resposta, o que garante que não há outro campo.

## Testes

Comando: `node --test test/clientes.test.js test/api.test.js`

| Momento | Testes | Passaram | Falharam |
|---|---|---|---|
| Antes da mudança | 29 | 29 | 0 |
| Depois da mudança | 34 | 34 | 0 |

Os testes atuais não foram alterados.

### Não executado nesta etapa

- `test/index.test.js` (1 teste): fica para Build and Test, que roda a suíte completa. São esperados 35 testes.

### Sem teste próprio

Estes casos foram conferidos só pela leitura do código; o plano não pede testes para eles:

- `/clientes/1/existe/` e `/clientes/1/Existe`: 404.
- `/clientes/total/existe`: 200 com `false`.
- `HEAD /clientes/1/existe`: 405 sem corpo.

## Desvios do plano

Nenhum.
