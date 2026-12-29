# Arquitetura

## Architecture Analysis

### System Overview

Um único processo Node.js recebe pedidos HTTP em `127.0.0.1`, aplica as regras do cadastro e guarda os clientes em memória. Não há banco de dados nem serviço externo.

### Architectural Style

Monólito pequeno em camadas. As dependências seguem uma só direção: `src/index.js` usa `src/api.js`, que usa `src/clientes.js`. O módulo de clientes não conhece HTTP.

### Component Relationships

```mermaid
flowchart LR
    Consumidor["Consumidor HTTP local"] -->|"HTTP e JSON"| Api["API HTTP<br/>src/api.js"]
    Entrada["Ponto de entrada<br/>src/index.js"] -->|"cria e inicia"| Api
    Api -->|"chama operações"| Cadastro["Cadastro de clientes<br/>src/clientes.js"]
    Cadastro -->|"lê e grava"| Memoria[("Map em memória")]
```

Alternativa em texto: o ponto de entrada cria e inicia a API HTTP. O consumidor local envia pedidos à API, que chama as operações do cadastro. O cadastro lê e grava em um `Map` em memória.

### Data Flow

1. `atender` separa o caminho da query string e pede as rotas a `encontrarRotas`.
2. A rota do método é executada; `POST` e `PUT` leem o corpo JSON, com limite de 100 KB.
3. O cadastro valida, consulta ou altera o `Map` e devolve cópias dos dados.
4. A API responde em JSON. Erros passam por `responderErro`, que define o status HTTP.

### Key Design Decisions

| Decisão observada | Consequência |
|---|---|
| `node:http` sem framework | Nenhuma dependência; rotas e erros são tratados no próprio código |
| Dados em um `Map` privado | Simples e isolado por instância; tudo se perde ao encerrar |
| `criarApi` recebe o cadastro como parâmetro opcional | Permite fornecer outro cadastro |
| Erros de domínio (`ErroCliente`) separados dos de HTTP (`ErroHttp`) | O domínio não depende de status HTTP |
| Escuta fixa em `127.0.0.1` | Compensa a falta de controle de acesso; expor a API em rede exigiria rever isso |

### Improvement Opportunities

O ponto ligado à intenção é a resolução de caminhos: `encontrarRotas` (`src/api.js:83-92`) trata qualquer segmento único após `/clientes/` como id, inclusive `total`. Um caminho fixo precisa ser reconhecido antes desse padrão. As demais pendências estão em [code-quality-assessment.md](code-quality-assessment.md).

## Interaction Diagrams

### Criar cliente

```mermaid
sequenceDiagram
    participant C as Consumidor
    participant A as API HTTP
    participant D as Cadastro de clientes
    C->>A: POST /clientes com nome e email
    A->>A: Lê o corpo JSON
    A->>D: criar(dados)
    alt Dados válidos e email livre
        D-->>A: Cópia do cliente com id
        A-->>C: 201 com o cliente
    else Dados inválidos
        D-->>A: ErroCliente invalido
        A-->>C: 400 com a mensagem de erro
    else Email repetido
        D-->>A: ErroCliente duplicado
        A-->>C: 409 com a mensagem de erro
    end
```

Alternativa em texto: a API lê o JSON e chama `criar`. Com dados válidos e e-mail livre, responde 201 com o cliente. Dados inválidos resultam em 400 e e-mail repetido, em 409.

### Pedido a `/clientes/total` hoje

```mermaid
flowchart TD
    Pedido["Pedido a /clientes/total"] --> Padrao["Tratado como /clientes/id"]
    Padrao --> Id["total não é inteiro positivo<br/>id vira NaN"]
    Id --> Metodo{"Método é GET, PUT ou DELETE?"}
    Metodo -->|"Sim"| NaoEncontrado["404 Cliente não encontrado"]
    Metodo -->|"Não"| NaoSuportado["405 com Allow: GET, PUT, DELETE"]
```

Alternativa em texto: `total` é tratado como um id inválido. `GET`, `PUT` e `DELETE` respondem 404, "Cliente não encontrado."; os outros métodos respondem 405.
