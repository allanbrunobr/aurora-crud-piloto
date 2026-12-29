# Leitura do código: aurora-crud-piloto

Leitura focada, feita só por leitura no commit `585e3d8cc62abc69739f79dd80b5ad404e236779`. Nenhum teste ou programa do projeto foi executado.

## Developer Code Scan Results

### Scan Coverage

- **Analyzed deeply**:
  - `src/api.js`
  - `src/clientes.js`
  - `test/api.test.js`
  - `test/clientes.test.js`
- **Skimmed only**:
  - `src/index.js`
  - `test/index.test.js` (só imports, nome e quantidade de testes)
  - `package.json`
  - `README.md`
- **Left out**: nenhuma pasta de build ou de dependências foi encontrada. A instalação e o workspace do AI-DLC ficaram fora por instrução.

### Packages Found

- `aurora-crud-piloto` 0.1.0 — aplicação privada — JavaScript (ES Modules) — cadastro de clientes fictícios com API HTTP local

### Build System

- **Type**: npm, sem etapa de build
- **Config Files**: `package.json`
- **Build Dependencies**: nenhuma; há um único pacote

### APIs Discovered

- HTTP — `src/api.js` — 8 operações em 4 formatos de caminho:
  - `/clientes`: `GET` (com filtro opcional `email`) e `POST`
  - `/clientes/total`: `GET`
  - `/clientes/{id}`: `GET`, `PUT` e `DELETE`
  - `/clientes/{id}/existe`: `GET`
- Interna — `src/clientes.js` — `criarCadastro()` com 8 operações: `criar`, `listar`, `contar`, `existe`, `buscar`, `buscarPorEmail`, `atualizar`, `excluir`
- Interna — `src/api.js` — `criarApi(cadastro)`

### Frameworks & Libraries

- Node.js — `>=22` — execução, servidor HTTP (`node:http`) e testes (`node:test`)
- Nenhuma biblioteca de terceiros

### Test Coverage

- **Test Directories**: `test/`
- **Test Frameworks**: `node:test` com `node:assert/strict`
- **Coverage Config**: absent
- **Contagem nos arquivos**: 35 testes, sendo 27 em `test/api.test.js`, 7 em `test/clientes.test.js` e 1 em `test/index.test.js`

### Code Quality Indicators

- **Linting**: nenhuma ferramenta configurada
- **CI/CD**: nenhum pipeline
- **Documentation**: README curto, com duas das rotas de consulta; comentários do código explicam as decisões não óbvias

### Technical Debt Signals

- Dados só em memória (`src/clientes.js:41`).
- Sem controle de acesso; a escuta é restrita a `127.0.0.1` (`src/index.js:3-4`).
- Busca por e-mail e checagem de repetição percorrem todos os clientes (`src/clientes.js:53-59`).
- Nenhum marcador TODO, FIXME ou HACK em `src/`, `test/`, `package.json` e `README.md`.

## Handoff Summary

- **Intent-relevant finding**: não há contagem por domínio. A única contagem é `contar()`, com o total geral (`src/clientes.js:83-85`), e nenhum código separa o domínio do e-mail. Hoje `/clientes/contagem-por-dominio` casa com o padrão por id (`src/api.js:100-106`): o texto vira `NaN` e `GET` responde 404, `Cliente não encontrado.` (deduzido da leitura). `/clientes/total` é reconhecido antes desse padrão (`src/api.js:97-98`).
- **Risks / follow-up**:
  - O e-mail é guardado sem espaços nas pontas e com a caixa original (`src/clientes.js:13-19`); só a comparação de repetidos ignora a caixa (`src/clientes.js:53-59`). Dois clientes podem, portanto, ter domínios que só diferem em maiúsculas.
  - O formato aceito garante um único `@` e um domínio com ponto (`src/clientes.js:1-2`).
  - Todos os e-mails válidos dos testes usam `example.com`; nenhum teste atual cadastra dois domínios diferentes.
  - Cabe aos requisitos definir se maiúsculas diferenciam domínios. A leitura não decide isso.
