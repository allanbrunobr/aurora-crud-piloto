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
- Nos testes HTTP, cada teste sobe sua própria API vazia em uma porta livre (`iniciarApi`) e usa verificações comuns, como `conferirErro` e `conferirLista`. As consultas de total e de existência comparam o texto exato do corpo (`conferirTotal`, `conferirExistencia`); a de contagem por domínio compara objetos, porque a ordem dos domínios não é garantida (`conferirContagemPorDominio`).

## Pontos ligados à intenção

| Local | Papel hoje |
|---|---|
| `src/api.js:52-59`, `listarOuBuscar` | Lista todos os clientes ou busca pelo e-mail |
| `src/api.js:61-66`, `rotasDaColecao` | Métodos de `/clientes` |
| `src/api.js:68-72`, `rotasDoTotal` | Métodos de `/clientes/total`; atende só `GET` |
| `src/api.js:74-78`, `rotasDaContagemPorDominio` | Métodos de `/clientes/contagem-por-dominio`; atende só `GET` |
| `src/api.js:80-84`, `rotasDaExistencia` | Métodos de `/clientes/{id}/existe`; atende só `GET` |
| `src/api.js:86-99`, `rotasDoCliente` | Métodos de `/clientes/{id}` |
| `src/api.js:101-114`, `encontrarRotas` | Compara os caminhos fixos, depois o padrão por id, e converte o id |
| `src/clientes.js:26-29`, em `validarDados` | Exige `nome` como texto não vazio e remove os espaços das pontas |
| `src/clientes.js:41` | `Map` privado, com o `id` como chave |
| `src/clientes.js:61-66`, `exigirEmailLivre` | Única checagem de repetição; não considera o `nome` |
| `src/clientes.js:79-81`, `listar` | Cópias completas dos clientes, em ordem de criação |
| `src/clientes.js:83-85`, `contar` | Total geral de clientes |
| `src/clientes.js:88-95`, `contarPorDominio` | Quantidade de clientes por domínio, em minúsculas |
| `src/clientes.js:115-122`, `atualizar` | Regrava o cliente na mesma chave, o que mantém a posição na listagem |
| `test/api.test.js:46-50`, `conferirLista` | Confere a listagem completa, inclusive a ordem |
| `test/api.test.js:72-80` | Teste HTTP da listagem vazia e com dois clientes |
| `test/api.test.js:250-298` | Testes HTTP do total |
| `test/api.test.js:343-389` | Testes HTTP da contagem por domínio |
| `test/clientes.test.js:94-111` | Teste de `contar` |
| `test/clientes.test.js:127-162` | Testes de `contarPorDominio` |

Nenhuma função devolve só os nomes dos clientes.
