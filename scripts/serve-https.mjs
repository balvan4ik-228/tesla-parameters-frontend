import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { preview } from 'vite';

const root = resolve(import.meta.dirname, '..');
const [key, cert] = await Promise.all([
  readFile(resolve(root, '.certs/lan-key.pem')),
  readFile(resolve(root, '.certs/lan.pem')),
]);

// Vite использует на preview те же маршруты /api и /s3, что и dev-сервер.
const server = await preview({
  root,
  mode: 'production',
  preview: {
    host: '0.0.0.0',
    port: 8443,
    strictPort: true,
    https: { key, cert },
  },
});
server.printUrls();
