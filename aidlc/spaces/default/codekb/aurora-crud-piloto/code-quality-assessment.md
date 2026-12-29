# Code Quality Assessment

Avaliação feita só por leitura. Nenhum teste foi executado, e não há medida de cobertura.

## Test Coverage

Há 16 declarações `test(`:

| Arquivo | Testes | Alcance |
|---|---|---|
| `test/api.test.js` | 12 | As cinco operações por HTTP, erros 400, 404, 405 e 409 |
| `test/clientes.test.js` | 3 | Ids, dados inválidos e e-mail repetido, direto no cadastro |
| `test/index.test.js` | 1 | Inicialização do processo na porta de `PORT` |

**Listagem e e-mail:**

- Lista vazia e com dois clientes: `test/api.test.js:72-80`.
- E-mail repetido com outra caixa: `test/api.test.js:153-163` e `test/clientes.test.js:50-64`; este último inclui espaços nas pontas.
- Formatos de e-mail recusados: `test/clientes.test.js:20-48`.

**Sem teste declarado:**

- Pedido com query string
- Corpo acima de 100 KB (413)
- Erro interno (500)
- Método não suportado em `/clientes`
- `PORT` inválida e porta em uso

## Quality Ratings

| Critério | Nota | Evidência |
|---|---|---|
| Naming clarity | good | Nomes descritivos e no mesmo idioma |
| Function size | good | Funções curtas; `criarCadastro` tem 55 linhas por reunir as operações do cadastro |
| Error handling | good | Tratamento central; falhas inesperadas são registradas (`src/api.js:90-100`) |
| Test presence | good | Cada arquivo de `src/` tem um arquivo de teste |
| Duplication | good | Nenhuma repetição relevante em `src/` |
| Dead code | good | Nenhum encontrado |

## Linting and CI/CD

Não há linter, formatador, configuração de cobertura nem pipeline de CI/CD.

## Documentation

O `README.md` tem três linhas e não explica como iniciar, testar ou chamar a API. Não há especificação OpenAPI. Os comentários no código explicam decisões não óbvias.

## Technical Debt

| Ponto | Local | Efeito |
|---|---|---|
| Query string descartada sem aviso | `src/api.js:81` | Um parâmetro não suportado é ignorado, e o pedido responde como se ele não existisse |
| Dados só em memória | `src/clientes.js:31-33` | Tudo se perde ao encerrar o processo |
| Sem controle de acesso | `src/index.js:3-4` | Restringe o uso à máquina local |
| Unicidade por percurso completo | `src/clientes.js:44-51` | O custo de criar e atualizar cresce com o número de clientes |
| Sem verificação automática de estilo ou testes | repositório | A qualidade depende de execução manual |

Não há TODO, FIXME, HACK, supressão de linter ou credencial no código.
