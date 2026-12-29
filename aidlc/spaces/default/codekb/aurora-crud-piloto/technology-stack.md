# Tecnologias

## Linguagem e execução

| Tecnologia | Versão | Uso |
|---|---|---|
| JavaScript (ES Modules) | a suportada pelo Node.js | Todo o código |
| Node.js | `>=22`, em `package.json` | Execução, servidor HTTP e testes |
| npm | não fixada | Scripts do projeto |

Não há framework web, TypeScript, banco de dados, contêiner nem infraestrutura como código.

## Comandos e configuração

| Item | Valor |
|---|---|
| `npm start` | `node src/index.js` |
| `npm test` | `node --test` |
| Variável `PORT` | inteiro de 1 a 65535; padrão 3000 |

Não existe etapa de build. As bibliotecas nativas usadas estão em [dependencies.md](dependencies.md).
