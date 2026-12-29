# Component Inventory

## Components

### Inicializador

- **Location**: `src/index.js`
- **Responsibility**: valida a variável `PORT` (padrão 3000), cria a API, coloca-a em escuta em `127.0.0.1` e encerra com código 1 se a porta for inválida ou o servidor falhar ao iniciar.
- **Depends on**: API HTTP

### API HTTP

- **Location**: `src/api.js`
- **Responsibility**: roteia por caminho e método, lê e limita o corpo JSON, escreve as respostas e converte erros em status HTTP.
- **Depends on**: Cadastro de Clientes, `node:http`

### Cadastro de Clientes

- **Location**: `src/clientes.js`
- **Responsibility**: valida os dados, garante e-mail único, atribui ids e guarda os clientes em memória.
- **Depends on**: nenhum componente

### Testes Automatizados

- **Location**: `test/`
- **Responsibility**: verificam a API por HTTP, o cadastro por chamada direta e a inicialização do processo.
- **Depends on**: Inicializador (como processo filho), API HTTP, Cadastro de Clientes

As assinaturas estão em `api-documentation.md`, e o alcance dos testes em `code-quality-assessment.md`.
