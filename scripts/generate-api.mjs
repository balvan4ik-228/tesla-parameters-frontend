import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { generateApi } from 'swagger-typescript-api';

const response = await fetch('http://localhost:3000/api/docs-json');
if (!response.ok) {
  throw new Error('Swagger недоступен: HTTP ' + response.status);
}
const swagger = await response.json();
const paths = Object.fromEntries(Object.entries(swagger.paths).filter(([path]) =>
  path === '/api/parameters' || path.startsWith('/api/parameters/'),
));
if (!paths['/api/parameters/feed']) {
  throw new Error('В Swagger отсутствует API ленты Tesla.');
}

const output = fileURLToPath(new URL('../src/api/', import.meta.url));
await mkdir(output, { recursive: true });

await generateApi({
  fileName: 'tesla-parameters.generated.ts',
  output,
  spec: { ...swagger, paths },
  httpClientType: 'axios',
  moduleNameFirstTag: true,
});
