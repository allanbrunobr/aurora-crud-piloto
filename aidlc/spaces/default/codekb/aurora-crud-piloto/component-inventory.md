# Inventário de componentes

## Componentes da aplicação

### Ponto de entrada

- **Arquivo**: `src/index.js`
- **Responsabilidade**: validar a variável `PORT`, iniciar a API em `127.0.0.1` e encerrar com mensagem clara se não conseguir.
- **Depende de**: API HTTP

### API HTTP

- **Arquivo**: `src/api.js`
- **Responsabilidade**: escolher a rota, converter o id do caminho, ler o corpo JSON, chamar o cadastro e converter resultados e erros em respostas HTTP.
- **Depende de**: Cadastro de clientes, `node:http`

### Cadastro de clientes

- **Arquivo**: `src/clientes.js`
- **Responsabilidade**: validar dados, gerar ids, impedir e-mails repetidos, contar os clientes no total e por domínio de e-mail, informar se um id existe e guardar os clientes em memória.
- **Depende de**: nada

## Componentes de teste

### Testes automatizados

- **Arquivos**: `test/index.test.js`, `test/api.test.js`, `test/clientes.test.js`
- **Responsabilidade**: verificar o início do programa, o contrato HTTP e as regras do cadastro.
- **Depende de**: os três componentes da aplicação, `node:test`
