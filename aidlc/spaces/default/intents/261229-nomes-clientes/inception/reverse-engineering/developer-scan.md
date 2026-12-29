## Developer Code Scan Results

Análise focada, feita só por leitura, no commit `c9bf652d1f7c852505cd0d14bea528c01177e5d0`. Nenhum teste ou programa do projeto foi executado; os comportamentos descritos foram deduzidos do código.

### Scan Coverage

- **Analyzed deeply**:
  - `src/api.js`
  - `src/clientes.js`
  - `test/api.test.js`
  - `test/clientes.test.js`
  - `README.md`
- **Skimmed only**:
  - `./` (lista de arquivos da raiz)
  - `package.json`
  - `src/index.js` (sem leitura do conteúdo; só busca por marcadores de pendência)
  - `test/index.test.js` (só contagem de testes e busca por marcadores de pendência)
- **Left out**: nenhuma pasta gerada ou de dependências foi encontrada na raiz. A instalação do AI-DLC (`.claude/`, `aidlc/`) não faz parte do projeto analisado.

### Packages Found

- `aurora-crud-piloto` — pacote npm único e privado — JavaScript (ES Modules) — cadastro de clientes fictícios com API HTTP local

### Build System

- **Type**: npm, sem etapa de build
- **Config Files**: `package.json`
- **Build Dependencies**: nenhuma

### APIs Discovered

- HTTP — `src/api.js` — 8 operações (método e caminho) em 5 caminhos:
  - `/clientes`: `GET` (com filtro opcional `email`), `POST`
  - `/clientes/total`: `GET`
  - `/clientes/contagem-por-dominio`: `GET`
  - `/clientes/{id}`: `GET`, `PUT`, `DELETE`
  - `/clientes/{id}/existe`: `GET`
- Interna — `src/clientes.js`, `criarCadastro()` — 9 operações: `criar`, `listar`, `contar`, `contarPorDominio`, `existe`, `buscar`, `buscarPorEmail`, `atualizar`, `excluir`
- Interna — `src/api.js` — `criarApi(cadastro)`

**Reconhecimento das rotas** (`encontrarRotas`, `src/api.js:101-114`):

1. `atender` descarta a query string antes de procurar a rota (linha 117).
2. `/clientes`, `/clientes/total` e `/clientes/contagem-por-dominio` são comparados por igualdade exata, nessa ordem (linhas 102-105).
3. Só depois vem o padrão `/clientes/{id}` com `/existe` opcional (linha 107). Ele aceita qualquer texto sem barra no lugar do id.
4. Um id que não é inteiro positivo vira `NaN`, que nenhum cliente possui (linha 112).
5. O que não casa com nada responde 404, `Caminho não encontrado.`.

**Cadastro** (`src/clientes.js`):

- Os clientes ficam em um `Map` privado, com o `id` como chave (linha 41).
- `listar()` devolve cópias completas (`id`, `nome`, `email`) na ordem do `Map` (linhas 79-81). Como os ids são crescentes e `atualizar` regrava a mesma chave (linha 120), a posição não muda ao atualizar: a ordem é a de criação.
- `nome` precisa ser texto não vazio e é guardado sem os espaços das pontas (linhas 26-29). Não há checagem de nome repetido; só o `email` é único (linhas 61-66).

### Frameworks & Libraries

- Node.js — `>=22` — execução, `node:http` e `node:test`
- Nenhuma biblioteca de terceiros

### Test Coverage

- **Test Directories**: `test/`
- **Test Frameworks**: `node:test` com `node:assert/strict`
- **Coverage Config**: absent

| Arquivo | Testes |
|---|---|
| `test/api.test.js` | 30 |
| `test/clientes.test.js` | 10 |
| `test/index.test.js` | 1 |
| **Total** | **41** |

Na área de interesse:

- A listagem é testada vazia e com dois clientes, em ordem de criação (`test/api.test.js:72-80`), e após exclusão (`test/clientes.test.js:9-18`).
- Cada consulta de caminho fixo tem testes de resultado, de acompanhamento das mudanças do cadastro e de recusa de outros métodos com 405 (`test/api.test.js:250-298` e `343-389`).
- Não há teste com dois clientes de mesmo nome, nem da ordem da listagem após atualizar um entre vários clientes.

### Code Quality Indicators

- **Linting**: ausente
- **CI/CD**: ausente
- **Documentation**: o README tem uma única seção de rotas, "Rotas de consulta", com três itens: `/clientes/total`, `/clientes/{id}/existe` e `/clientes/contagem-por-dominio`. Não descreve as rotas de manutenção, a listagem, a busca por e-mail nem como iniciar ou testar. Os comentários do código são curtos e explicam os motivos.

### Technical Debt Signals

- Dados só em memória (`src/clientes.js:41`).
- API sem autenticação (`src/api.js`).
- Busca por e-mail e contagem por domínio percorrem todos os clientes (`src/clientes.js:53-59` e `88-95`).
- Nenhum marcador TODO, FIXME ou HACK em `src/` e `test/`.

## Handoff Summary

- **Intent-relevant finding**: `/clientes/nomes` não existe hoje. O caminho casa com o padrão por id (`src/api.js:107`) e `nomes` é tratado como id inválido: `GET`, `PUT` e `DELETE` respondem 404, `Cliente não encontrado.`, e os outros métodos respondem 405 com `Allow: GET, PUT, DELETE`. Nenhuma operação do cadastro devolve só os nomes; `listar()` devolve os clientes completos (`src/clientes.js:79-81`).
- **Risks / follow-up**:
  - Os caminhos fixos só funcionam porque são testados antes do padrão por id (`src/api.js:103-105`).
  - Nomes podem se repetir entre clientes, e nada no código ou nos testes define como uma lista de nomes trataria isso.
  - A ordem atual da listagem é a de criação, sem ordenação alfabética.
  - O README e os testes do total e da contagem por domínio mostram como as consultas anteriores foram documentadas e verificadas.
