import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { isIP } from 'node:net';
import { join, resolve } from 'node:path';

const lanIp = process.argv[2];
if (!lanIp || !isIP(lanIp)) {
  console.error('Укажи IP ноутбука: npm run cert:lan -- 192.168.1.4');
  process.exit(1);
}

let openssl = process.env.OPENSSL_BIN || 'openssl';
if (process.platform === 'win32' && !process.env.OPENSSL_BIN) {
  const gitExecPath = execFileSync('git', ['--exec-path'], { encoding: 'utf8' }).trim();
  const bundled = resolve(gitExecPath, '../../../usr/bin/openssl.exe');
  if (existsSync(bundled)) openssl = bundled;
}

const directory = resolve(import.meta.dirname, '../.certs');
mkdirSync(directory, { recursive: true });
const ca = join(directory, 'ca.pem');
const caKey = join(directory, 'ca-key.pem');
const cert = join(directory, 'lan.pem');
const key = join(directory, 'lan-key.pem');
const config = join(directory, 'openssl.cnf');
const request = join(directory, 'lan.csr');

writeFileSync(config, [
  '[req]',
  'distinguished_name = dn',
  'prompt = no',
  '[dn]',
  'CN = Tesla Parameters Lab 7',
  '[ca]',
  'basicConstraints = critical,CA:TRUE,pathlen:0',
  'keyUsage = critical,keyCertSign,cRLSign',
  'subjectKeyIdentifier = hash',
  '[lan]',
  'basicConstraints = critical,CA:FALSE',
  'keyUsage = critical,digitalSignature,keyEncipherment',
  'extendedKeyUsage = serverAuth',
  'subjectAltName = @names',
  '[names]',
  'DNS.1 = localhost',
  'IP.1 = 127.0.0.1',
  ...(lanIp === '127.0.0.1' ? [] : ['IP.2 = ' + lanIp]),
  '',
].join('\n'));

const run = (...args) => execFileSync(openssl, args, { stdio: 'inherit' });
if (existsSync(ca) !== existsSync(caKey)) {
  throw new Error('В .certs должна быть полная пара ca.pem и ca-key.pem.');
}
if (!existsSync(ca)) {
  run('req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-days', '365',
    '-config', config, '-extensions', 'ca', '-keyout', caKey, '-out', ca);
}
run('req', '-new', '-newkey', 'rsa:2048', '-nodes', '-config', config,
  '-keyout', key, '-out', request);
run('x509', '-req', '-in', request, '-CA', ca, '-CAkey', caKey, '-CAcreateserial',
  '-out', cert, '-days', '90', '-extfile', config, '-extensions', 'lan');
run('verify', '-CAfile', ca, '-verify_ip', lanIp, cert);
console.log('Сертификат готов для https://' + (isIP(lanIp) === 6 ? '[' + lanIp + ']' : lanIp) + ':8443');
