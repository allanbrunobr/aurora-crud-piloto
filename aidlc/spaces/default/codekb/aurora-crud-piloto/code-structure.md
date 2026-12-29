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

## Pontos ligados à intenção

| Local | Papel hoje |
|---|---|
| `src/api.js:61-66`, `rotasDaColecao` | Métodos de `/clientes` |
| `src/api.js:68-81`, `rotasDoCliente` | Métodos de `/clientes/{id}` |
| `src/api.js:83-92`, `encontrarRotas` | Escolhe o grupo de rotas pelo caminho |
| `src/clientes.js:41` | `Map` privado; seu tamanho é a quantidade de clientes |
| `src/clientes.js:69-110` | Operações públicas do cadastro; nenhuma faz contagem |
