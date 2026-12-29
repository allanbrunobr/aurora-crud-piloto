# Varredura de Código — aurora-crud-piloto

Leitura do código no commit `4332ff7189402cb3dd2e879bbdb4ca077e7f23bb`. Nenhum teste, build ou programa do projeto foi executado. O que não é fato lido no código está marcado como **inferência**.

## Developer Code Scan Results

### Scan Coverage
- **Analyzed deeply**:
  - `package.json`
  - `README.md`
  - `src/api.js`
  - `src/clientes.js`
  - `src/index.js`
  - `test/api.test.js`
  - `test/clientes.test.js`
  - `test/index.test.js`
- **Skimmed only**: nenhuma área.
- **Left out**:
  - `.claude/` e `aidlc/` (instalação e área de trabalho do AI-DLC)
  - `.gitignore` (contém somente a seção marcada do AI-DLC, linhas 1-29)

### Packages Found
- `aurora-crud-piloto` (0.1.0, privado) — aplicação única, sem workspaces — JavaScript (módulos ES) — cadastro de clientes fictícios por API HTTP (`package.json:2-6`)

Módulos:

| Arquivo | Classificação | Exporta | Importa do projeto |
|---|---|---|---|
| `src/index.js` | Configuration (ponto de entrada) | nada | `src/api.js` |
| `src/api.js` | Controller/Handler | `criarApi` (`:103`) | `src/clientes.js` |
| `src/clientes.js` | Service e Repository em memória | `ErroCliente` (`:4`), `criarCadastro` (`:32`) | nada |

Não há importação circular.

### Build System
- **Type**: npm, sem etapa de build. Scripts: `start` = `node src/index.js`; `test` = `node --test` (`package.json:10-13`)
- **Config Files**: `package.json`. Não há lockfile.
- **Build Dependencies**: nenhuma; `package.json` não declara `dependencies` nem `devDependencies`

### APIs Discovered
- HTTP/JSON — `src/api.js:47-67` — 5 operações em 2 caminhos: `GET` e `POST` em `/clientes`; `GET`, `PUT` e `DELETE` em `/clientes/{id}`; qualquer outro método responde 405 (`src/api.js:82-86`)
- Interna — `src/clientes.js:54-85` — 5 métodos: `criar`, `listar`, `buscar` (por id), `atualizar`, `excluir`

### Frameworks & Libraries
- Node.js — `>=22` (`package.json:7-9`) — ambiente de execução
- Nenhum framework ou biblioteca externa. Módulos nativos: `node:http` no código; `node:test`, `node:assert/strict`, `node:events`, `node:child_process`, `node:net` e `node:url` nos testes

### Test Coverage
- **Test Directories**: `test/`, com 16 declarações `test(`: 12 em `api.test.js`, 3 em `clientes.test.js` e 1 em `index.test.js`
- **Test Frameworks**: `node:test` com `node:assert/strict`
- **Coverage Config**: absent

### Code Quality Indicators
- **Linting**: nenhum linter ou formatador configurado
- **CI/CD**: nenhum arquivo de pipeline
- **Documentation**: `README.md` de 3 linhas, sem instruções de uso nem descrição da API; os comentários no código são poucos e explicam o motivo das decisões

### Technical Debt Signals
- A query string é descartada sem aviso (`src/api.js:81`): parâmetro desconhecido não gera erro
- Dados somente em memória, perdidos ao encerrar o processo (`src/clientes.js:31-33`)
- Sem controle de acesso, compensado pela escuta apenas em `127.0.0.1` (`src/index.js:3-4`)
- Unicidade de e-mail verificada por percurso de todos os clientes (`src/clientes.js:44-51`)
- Sem teste declarado para: corpo acima de 100 KB (413), erro interno (500), 405 em `/clientes`, `PORT` inválida e porta em uso
- Nenhum TODO, FIXME, HACK, supressão de linter ou credencial no código

### E-mail e GET /clientes hoje

**Validação.** O e-mail precisa ser texto; passa por `trim()` e pela expressão `FORMATO_EMAIL` (`src/clientes.js:2`, `:23-26`). O formato aceita `+` e outros sinais na parte antes do `@`.

**Armazenamento.** Guarda-se o valor sem espaços nas pontas e com a caixa original (`src/clientes.js:58`, `:76`). O teste em `test/clientes.test.js:61-62` espera `Ana@example.com` com a maiúscula mantida.

**Comparação.** A única comparação de e-mail está em `exigirEmailLivre`, que usa `toLowerCase()` dos dois lados (`src/clientes.js:44-51`). Essa função é interna ao cadastro. Como criar e atualizar passam por ela (`:57`, `:75`), há no máximo um cliente por e-mail, sem diferença de caixa.

**Rota.** `atender` usa só o trecho de `req.url` antes de `?` (`src/api.js:81`). `GET /clientes` chama `cadastro.listar()` sem ler o pedido (`src/api.js:49`). Portanto, `GET /clientes?email=x` e `GET /clientes?email=` respondem hoje 200 com a lista completa. Não há leitura de parâmetros nem decodificação de URL em nenhum ponto.

**Testes que cobrem a área.**
- Lista por HTTP: `test/api.test.js:72-80` e o auxiliar `conferirLista` (`:46-50`)
- E-mail repetido com outra caixa: `test/api.test.js:153-163` e `test/clientes.test.js:50-64`
- Formato de e-mail: `test/clientes.test.js:20-48`
- Nenhum teste envia query string

## Handoff Summary
- **Intent-relevant finding**: não existe busca por e-mail; `src/api.js:81` descarta a query string e `src/api.js:49` devolve sempre a lista completa. A regra de comparação sem diferença de caixa já existe, mas só dentro de `exigirEmailLivre` (`src/clientes.js:44-51`).
- **Risks / follow-up**:
  - Para R-01 da revisão da intenção: um e-mail inexistente ou em branco na query recebe hoje 200 com a lista completa. O resultado desejado segue para requisitos.
  - Para R-02: `GET /clientes` sem query responde 200 com a lista, comportamento esperado por `test/api.test.js:72-80` e `test/index.test.js:45-47`.
  - `buscar` já significa busca por id (`src/clientes.js:68-70`).
  - **Inferência**: um `+` não codificado na query costuma ser lido como espaço por analisadores de formulário, como `URLSearchParams`; o cadastro aceita e-mails com `+`.
