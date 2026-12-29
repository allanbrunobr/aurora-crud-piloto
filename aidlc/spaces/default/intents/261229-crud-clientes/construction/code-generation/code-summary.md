# Resumo do Código — Cadastro de Clientes da Aurora Simulada

## Arquivos criados

| Arquivo | Conteúdo |
|---|---|
| `package.json` | módulos ES, scripts `start` e `test`, Node.js 22 ou mais recente, nenhuma dependência |
| `src/clientes.js` | validação, email único, `id` sequencial e armazenamento em memória |
| `src/api.js` | rotas HTTP, leitura do JSON, códigos de resposta e erros em português |
| `src/index.js` | inicia a API em `127.0.0.1`, porta 3000 ou a da variável `PORT` |
| `test/clientes.test.js` | 3 testes das regras, sem HTTP |
| `test/api.test.js` | 12 testes das operações por HTTP |
| `test/index.test.js` | 1 teste da inicialização de `src/index.js` |

Nenhum arquivo que já existia no projeto foi alterado por esta etapa: `README.md` e `.gitignore` continuam como estavam.

## Como usar

- Iniciar a API: `npm start`. Para outra porta: `PORT=8080 npm start`.
- Rodar os testes: `M5_LEVE=1 node --test`.

## Decisões de implementação

- As regras de clientes ficam separadas do HTTP, e cada cadastro criado é independente. Por isso os testes não dividem dados.
- As operações devolvem cópias dos clientes, para que ninguém altere o cadastro por fora.
- Ao atualizar, a API verifica primeiro se o cliente existe (404), depois os dados (400), depois o email repetido (409).
- Um corpo acima de 100 KB é lido até o fim e descartado antes do 413, para que o cliente receba a resposta.
- A API escuta só em `127.0.0.1`, porque não há controle de acesso.

## Testes

Comando executado: `M5_LEVE=1 node --test`. Resultado: 16 testes, 16 passaram, 0 falharam, 0 pulados.

Todos os testes escritos foram executados. A cobertura de linhas não foi medida, porque este trabalho não tem meta para ela.

Comportamentos sem teste automatizado:

- resposta 413 para corpo acima de 100 KB;
- resposta 500 para falha inesperada;
- mensagens de `src/index.js` para `PORT` inválida e porta ocupada.

## Mudanças em relação ao plano inicial

- A confirmação de que a API inicia era manual. A pedido do usuário, virou o teste `test/index.test.js`, e o total passou de 15 para 16 testes. O plano e as instruções de teste foram atualizados.
- O comando de teste passou a ser `M5_LEVE=1 node --test`, também a pedido do usuário.
