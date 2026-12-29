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
3. O cadastro valida, consulta ou altera o `Map`. Os clientes devolvidos são cópias.
4. A API responde em JSON. Erros passam por `responderErro`, que define o status HTTP.

### Key Design Decisions

| Decisão observada | Consequência |
|---|---|
| `node:http` sem framework | Nenhuma dependência; rotas e erros são tratados no próprio código |
| Caminhos fixos reconhecidos antes do padrão por id | `/clientes/total` e `/clientes/contagem-por-dominio` não são confundidos com um id |
| Um só padrão reconhece `/clientes/{id}` e `/clientes/{id}/existe` | Qualquer outro texto no lugar do id é tratado como id inválido, não como caminho desconhecido |
| Dados em um `Map` privado | Simples e isolado por instância; mantém a ordem de criação na listagem; tudo se perde ao encerrar |
| `criarApi` recebe o cadastro como parâmetro opcional | Permite fornecer outro cadastro |
| Erros de domínio (`ErroCliente`) separados dos de HTTP (`ErroHttp`) | O domínio não depende de status HTTP |
| Cliente inexistente sinalizado por exceção | `buscar`, `atualizar` e `excluir` compartilham a mesma checagem, `obter`; `existe` consulta o `Map` direto e não lança erro |
| Contagens calculadas no cadastro, a partir do `Map` | A API só monta a resposta de `/clientes/total` e repassa a de `/clientes/contagem-por-dominio` |
| Escuta fixa em `127.0.0.1` | Compensa a falta de controle de acesso; expor a API em rede exigiria rever isso |

### Improvement Opportunities

As pendências encontradas estão em [code-quality-assessment.md](code-quality-assessment.md). O que o código faz hoje na área desta intenção está em [api-documentation.md](api-documentation.md).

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

### Listar clientes

```mermaid
sequenceDiagram
    participant C as Consumidor
    participant A as API HTTP
    participant D as Cadastro de clientes
    C->>A: GET /clientes sem o parâmetro email
    A->>D: listar()
    D-->>A: Cópias completas, em ordem de criação
    A-->>C: 200 com a lista, vazia se não houver clientes
```

Alternativa em texto: sem o parâmetro `email`, a API chama `listar` e responde 200 com todos os clientes, com `id`, `nome` e `email`, em ordem de criação. Se não houver clientes, a lista vem vazia.

### Consultar cliente pelo id

```mermaid
sequenceDiagram
    participant C as Consumidor
    participant A as API HTTP
    participant D as Cadastro de clientes
    C->>A: GET /clientes/id
    A->>A: Converte o id em número ou NaN
    A->>D: buscar(id)
    alt Cliente existe
        D-->>A: Cópia do cliente
        A-->>C: 200 com o cliente
    else Cliente não existe ou id inválido
        D-->>A: ErroCliente inexistente
        A-->>C: 404 Cliente não encontrado
    end
```

Alternativa em texto: a API converte o id do caminho em número, ou em `NaN` quando ele não é um inteiro positivo, e chama `buscar`. Se o cliente existe, responde 200 com os dados. Se não existe ou o id é inválido, o cadastro lança `ErroCliente` do tipo `inexistente` e a API responde 404.

### Consultar o total de clientes

```mermaid
sequenceDiagram
    participant C as Consumidor
    participant A as API HTTP
    participant D as Cadastro de clientes
    C->>A: GET /clientes/total
    A->>A: Reconhece o caminho fixo antes do padrão por id
    A->>D: contar()
    D-->>A: Quantidade de clientes
    A-->>C: 200 com o total
```

Alternativa em texto: a API reconhece `/clientes/total` antes de testar o padrão por id, chama `contar` e responde 200 com a quantidade de clientes. `/clientes/contagem-por-dominio` segue o mesmo fluxo, com `contarPorDominio`.
