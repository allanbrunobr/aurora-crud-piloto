## Developer Code Scan Results

Varredura focada na consulta de clientes, feita só por leitura. Nenhum teste ou programa foi executado.

### Scan Coverage
- **Analyzed deeply**:
  - `src/api.js`
  - `src/clientes.js`
  - `test/api.test.js`
  - `test/clientes.test.js`
- **Skimmed only**:
  - `src/index.js`
  - `test/index.test.js`
  - `package.json`
  - `README.md`
- **Left out**: nenhuma pasta de build, dependências ou cache foi encontrada na raiz

### Packages Found
- `aurora-crud-piloto` — aplicação (pacote único, privado, versão 0.1.0) — JavaScript — API HTTP local de cadastro de clientes fictícios

### Build System
- **Type**: npm, sem etapa de build
- **Config Files**: `package.json`
- **Build Dependencies**: nenhuma

### APIs Discovered
- HTTP — `src/api.js` — 6 endpoints em 3 caminhos: `/clientes` (GET, POST; o GET também busca por `email`), `/clientes/total` (GET) e `/clientes/{id}` (GET, PUT, DELETE)
- Interna — `src/clientes.js` — `criarCadastro()` com 7 operações: `criar`, `listar`, `contar`, `buscar`, `buscarPorEmail`, `atualizar`, `excluir`
- Interna — `src/api.js` — `criarApi(cadastro)`

### Frameworks & Libraries
- Node.js — `>=22` — execução, servidor HTTP (`node:http`) e testes (`node:test`)
- Nenhum pacote de terceiros

### Test Coverage
- **Test Directories**: `test/`
- **Test Frameworks**: `node:test` com `node:assert/strict`; 30 testes (23 em `api.test.js`, 6 em `clientes.test.js`, 1 em `index.test.js`)
- **Coverage Config**: absent

### Code Quality Indicators
- **Linting**: nenhum
- **CI/CD**: nenhum pipeline encontrado
- **Documentation**: README com uma frase, sem endpoints; comentários no código curtos e úteis

### Technical Debt Signals
- Dados só em memória: `Map` em `src/clientes.js:41`
- Checagem e busca de e-mail percorrem todos os clientes: `src/clientes.js:53-59`
- Sem teste para corpo acima de 100 KB (413), falha inesperada (500) e 405 em `/clientes`
- Nenhum marcador TODO, FIXME ou HACK

## Handoff Summary
- **Intent-relevant finding**: `GET /clientes/{id}/existe` não existe. O padrão de `src/api.js:94` aceita um único segmento após `/clientes/`; por isso, qualquer método em `/clientes/{id}/existe` recebe 404 "Caminho não encontrado.". A consulta por id é `buscar(id)` (`src/clientes.js:87-89`), que lança `ErroCliente` do tipo `inexistente` quando não há cliente; nenhuma operação pública informa a existência como verdadeiro ou falso.
- **Risks / follow-up**:
  - Um id que não é inteiro positivo vira `NaN` (`src/api.js:99`) e hoje tem a mesma resposta de um cliente inexistente: 404 "Cliente não encontrado.".
  - `/clientes/total` é reconhecido antes do padrão por id (`src/api.js:91-92`).
  - O acervo anterior dizia que `/clientes/total` não existia e contava 25 testes; as duas informações estão desatualizadas.
