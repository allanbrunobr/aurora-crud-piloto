import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const ARQUIVO_INICIAL = fileURLToPath(new URL('../src/index.js', import.meta.url));

/** Pede ao sistema uma porta livre e a devolve já liberada. */
async function obterPortaLivre() {
  const servidor = createServer();
  servidor.listen(0, '127.0.0.1');
  await once(servidor, 'listening');
  const { port } = servidor.address();
  servidor.close();
  await once(servidor, 'close');
  return port;
}

test('index.js inicia a API na porta de PORT e responde aos pedidos', { timeout: 10_000 }, async (t) => {
  const porta = await obterPortaLivre();
  const processo = spawn(process.execPath, [ARQUIVO_INICIAL], {
    env: { ...process.env, PORT: String(porta) },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  const encerrado = once(processo, 'exit');
  t.after(async () => {
    processo.kill();
    await encerrado;
  });

  let erros = '';
  processo.stderr.setEncoding('utf8').on('data', (texto) => { erros += texto; });
  const [saida] = await Promise.race([
    once(processo.stdout.setEncoding('utf8'), 'data'),
    encerrado.then(([codigo]) => {
      throw new Error(`index.js encerrou antes de iniciar (código ${codigo}): ${erros}`);
    }),
  ]);

  const endereco = `http://127.0.0.1:${porta}/clientes`;
  assert.equal(saida.trim(), `API de clientes em ${endereco}`);

  const resposta = await fetch(endereco);
  assert.equal(resposta.status, 200);
  assert.deepEqual(await resposta.json(), []);
});
