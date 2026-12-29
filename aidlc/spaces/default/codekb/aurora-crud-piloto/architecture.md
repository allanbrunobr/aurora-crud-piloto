# Architecture

## Architecture Analysis

### System Overview

Um único processo Node.js oferece uma API HTTP com JSON e guarda os clientes em memória. Não há banco de dados nem chamadas a outros serviços.

### Architectural Style

Monolithic, em duas camadas mais o ponto de entrada: transporte HTTP (`src/api.js`) e regras com armazenamento (`src/clientes.js`). As dependências seguem um só sentido.

### Component Relationships

```mermaid
flowchart LR
    Consumidor["Consumidor HTTP local"] -->|"HTTP e JSON"| Api["API HTTP (src/api.js)"]
    Inicio["Inicializador (src/index.js)"] -->|"criarApi"| Api
    Api -->|"operações do cadastro"| Cadastro["Cadastro de Clientes (src/clientes.js)"]
    Cadastro --> Memoria[("Map em memória")]
```

Em texto: o Inicializador cria a API HTTP e a coloca em escuta. O consumidor chama a API HTTP, que usa o Cadastro de Clientes. O cadastro guarda os dados em um `Map`.

### Data Flow

1. `atender` separa o caminho da query string, descarta a query e escolhe as rotas (`src/api.js:80-88`).
2. Em `POST` e `PUT`, `lerJson` lê o corpo com limite de 100 KB (`src/api.js:26-45`).
3. O cadastro valida, aplica a unicidade de e-mail e devolve cópias dos registros (`src/clientes.js:53-85`).
4. `responder` escreve o JSON; `responderErro` converte erros em status HTTP (`src/api.js:17-24`, `:90-100`).

### Key Design Decisions

| Decisão | Implicação |
|---|---|
| Só módulos nativos do Node.js | Sem dependências para atualizar; roteamento e leitura do corpo são escritos à mão |
| Cadastro recebido como parâmetro de `criarApi` (`src/api.js:103`) | Cada servidor pode ter um cadastro próprio, o que isola os testes |
| Erros de domínio com `tipo`, traduzidos na camada HTTP (`src/api.js:6`) | O cadastro não conhece HTTP; um tipo novo exige entrada em `STATUS_POR_TIPO` |
| Operações devolvem cópias (`src/clientes.js:53`) | Quem chama não altera o cadastro por fora |
| Escuta apenas em `127.0.0.1` (`src/index.js:3-4`) | Compensa a ausência de controle de acesso |

### Improvement Opportunities

Os pontos fracos e sua localização estão em `code-quality-assessment.md`, seção Technical Debt. Os de arquitetura são a ausência de persistência e o descarte da query string.

## Interaction Diagrams

### Criar cliente

```mermaid
sequenceDiagram
    participant C as Consumidor
    participant A as API HTTP
    participant D as Cadastro de Clientes
    C->>A: POST /clientes com nome e email
    A->>A: lê e interpreta o corpo JSON
    A->>D: criar(dados)
    D->>D: valida dados e verifica email livre
    alt dados aceitos
        D-->>A: cópia do cliente com id
        A-->>C: 201 com o cliente
    else dados inválidos
        D-->>A: ErroCliente invalido
        A-->>C: 400 com erro
    else email repetido
        D-->>A: ErroCliente duplicado
        A-->>C: 409 com erro
    end
```

Em texto: a API lê o JSON e chama `criar`. O cadastro valida os dados e a unicidade do e-mail. O resultado é 201 com o cliente, 400 para dados inválidos ou 409 para e-mail repetido.

### Listar clientes

```mermaid
sequenceDiagram
    participant C as Consumidor
    participant A as API HTTP
    participant D as Cadastro de Clientes
    C->>A: GET /clientes
    A->>A: descarta a query string, se houver
    A->>D: listar()
    D-->>A: cópias de todos os clientes
    A-->>C: 200 com a lista
```

Em texto: a API descarta qualquer query string, chama `listar` e responde 200 com todos os clientes.

### Atualizar cliente

```mermaid
sequenceDiagram
    participant C as Consumidor
    participant A as API HTTP
    participant D as Cadastro de Clientes
    C->>A: PUT /clientes/id com nome e email
    A->>D: buscar(id)
    alt cliente inexistente
        D-->>A: ErroCliente inexistente
        A-->>C: 404 com erro
    else cliente existe
        A->>A: lê e interpreta o corpo JSON
        A->>D: atualizar(id, dados)
        D-->>A: cópia atualizada ou ErroCliente
        A-->>C: 200, 400 ou 409
    end
```

Em texto: a API confere primeiro se o cliente existe, por isso o 404 vem antes de qualquer erro no corpo. Depois lê o JSON e chama `atualizar`, com resposta 200, 400 ou 409.

### Buscar e excluir por id

Seguem o mesmo caminho, sem corpo no pedido: a API chama `buscar` ou `excluir` e responde 200 ou 204; se o cliente não existe, 404.
