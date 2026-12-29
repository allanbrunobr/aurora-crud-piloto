# Estrutura do código

## Organização

```text
aurora-crud-piloto/
├── package.json
├── README.md
├── src/
│   ├── index.js      entrada e configuração
│   ├── api.js        rotas e respostas HTTP
│   └── clientes.js   regras e armazenamento
└── test/
    ├── index.test.js
    ├── api.test.js
    └── clientes.test.js
```

É um único pacote npm, com um arquivo de teste para cada módulo de `src/`. As responsabilidades estão em [component-inventory.md](component-inventory.md).

## Padrões de código

- ES Modules, com imports relativos que incluem a extensão `.js`.
- Nomes, comentários e mensagens em português; funções e variáveis em camelCase e constantes em `MAIUSCULAS_COM_SUBLINHADO`.
- Fábricas (`criarApi`, `criarCadastro`) em vez de classes; classes só para erros.
- Cada grupo de rotas é um objeto que associa o método HTTP à função que o atende. O cabeçalho `Allow` das respostas 405 é montado a partir das chaves desse objeto.
- O cadastro devolve cópias, para que o chamador não altere os dados guardados.
- Falhas são lançadas como exceção e convertidas em resposta em um só lugar, `responderErro`.
- Nos testes HTTP, cada teste sobe sua própria API vazia em uma porta livre (`iniciarApi`) e usa verificações comuns, como `conferirErro` e `conferirLista`.

## Pontos ligados à intenção

| Local | Papel hoje |
|---|---|
| `src/api.js:68-72`, `rotasDoTotal` | Métodos de `/clientes/total`; atende só `GET` |
| `src/api.js:74-87`, `rotasDoCliente` | Métodos de `/clientes/{id}` |
| `src/api.js:89-100`, `encontrarRotas` | Escolhe o grupo de rotas pelo caminho e converte o id |
| `src/clientes.js:41` | `Map` privado, com o `id` como chave |
| `src/clientes.js:44-50`, `obter` | Função interna que lança o erro `inexistente` |
| `src/clientes.js:87-89`, `buscar` | Consulta pública por id |
| `test/api.test.js:82-99` | Testes da consulta por id: existente, inexistente e não numérico |
