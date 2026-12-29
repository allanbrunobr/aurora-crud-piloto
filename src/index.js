import { criarApi } from './api.js';

// Somente acesso local: a API não tem controle de acesso.
const ENDERECO = '127.0.0.1';

const textoPorta = process.env.PORT ?? '3000';
const porta = Number(textoPorta);

if (!/^\d+$/.test(textoPorta) || porta < 1 || porta > 65535) {
  console.error(`PORT inválida: "${textoPorta}". Use um número inteiro de 1 a 65535.`);
  process.exit(1);
}

const servidor = criarApi();

servidor.on('error', (erro) => {
  if (erro.code === 'EADDRINUSE') {
    console.error(`A porta ${porta} já está em uso. Escolha outra com a variável PORT.`);
  } else {
    console.error(`Não foi possível iniciar a API: ${erro.message}`);
  }
  process.exit(1);
});

servidor.listen(porta, ENDERECO, () => {
  console.log(`API de clientes em http://${ENDERECO}:${porta}/clientes`);
});
