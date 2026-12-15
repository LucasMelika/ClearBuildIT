// Deploys dist/ to Strato over SFTP.
//   npm run deploy               build + audit, back up the live folder, upload (never deletes)
//   npm run deploy -- --dry-run  show what would be uploaded, connect to nothing
//   npm run deploy:setup-key     install the SSH key once (asks for the SFTP password in the terminal)
//   npm run deploy:list          list the folders on the webspace, to find STRATO_DIR
// Settings live in .env.deploy (not in git): STRATO_HOST, STRATO_USER, STRATO_DIR, optional STRATO_KEY.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync, statSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join } from 'node:path';
import { uploadBatch, checkRemoteDir, parseEnv, mergeAuthorizedKeys } from './deploy-lib.mjs';

const args = new Set(process.argv.slice(2));
const die = (msg) => { console.error(`deploy: ${msg}`); process.exit(1); };

if (!existsSync('.env.deploy')) die('.env.deploy ontbreekt. Kopieer .env.deploy.example en vul het in.');
const env = parseEnv(readFileSync('.env.deploy', 'utf8'));
const { STRATO_HOST: host, STRATO_USER: user } = env;
const key = (env.STRATO_KEY || '~/.ssh/strato_clearbuildit').replace(/^~/, homedir());
if (!host || !user) die('STRATO_HOST en STRATO_USER moeten in .env.deploy staan.');

const target = `${user}@${host}`;
const baseOpts = ['-oStrictHostKeyChecking=accept-new'];
const keyOpts = ['-i', key, '-oIdentitiesOnly=yes', '-oBatchMode=yes', ...baseOpts];
const work = join(tmpdir(), `clearbuildit-deploy-${process.pid}`);
mkdirSync(work, { recursive: true });

function sftp(lines, { interactive = false } = {}) {
  const file = join(work, `batch-${Date.now()}.sftp`);
  writeFileSync(file, `${lines.join('\n')}\n`);
  const opts = interactive ? ['-oBatchMode=no', ...baseOpts] : keyOpts;
  return spawnSync('sftp', [...opts, '-b', file, target], { stdio: 'inherit' }).status === 0;
}

if (args.has('--list')) {
  const ok = sftp(['pwd', 'ls -la'], { interactive: !existsSync(key) });
  process.exit(ok ? 0 : 1);
}

if (args.has('--setup-key')) {
  if (!existsSync(`${key}.pub`)) die(`publieke sleutel ${key}.pub niet gevonden. Maak hem met: ssh-keygen -t ed25519 -f ${key}`);
  const current = join(work, 'authorized_keys');
  console.log('Stap 1/2: bestaande sleutels ophalen. Typ het SFTP-wachtwoord als daarom gevraagd wordt.');
  sftp(['-mkdir .ssh', `-get .ssh/authorized_keys "${current}"`], { interactive: true });
  const merged = mergeAuthorizedKeys(existsSync(current) ? readFileSync(current, 'utf8') : '', readFileSync(`${key}.pub`, 'utf8'));
  writeFileSync(current, merged);
  console.log('Stap 2/2: sleutel plaatsen. Typ het wachtwoord nog één keer.');
  if (!sftp([`put "${current}" .ssh/authorized_keys`, 'chmod 600 .ssh/authorized_keys', 'chmod 700 .ssh'], { interactive: true })) die('sleutel plaatsen mislukt');
  console.log(sftp(['pwd']) ? 'Klaar: inloggen met de sleutel werkt. Je hebt geen wachtwoord meer nodig.' : 'Sleutel staat erop, maar inloggen met de sleutel lukt nog niet. Mogelijk staat deze toegang alleen wachtwoorden toe.');
  process.exit(0);
}

let remote;
try { remote = checkRemoteDir(env.STRATO_DIR); } catch (e) { die(`${e.message}. Zoek de map met: npm run deploy:list`); }

if (!args.has('--skip-build') && !args.has('--dry-run')) {
  console.log('Bouwen en controleren…');
  if (spawnSync('npm', ['run', 'build'], { stdio: 'inherit' }).status !== 0) die('build of controle mislukt; er is niets geüpload.');
}
if (!existsSync('dist/index.html')) die('dist/ is leeg. Draai eerst npm run build.');

const walk = (dir, base = '') => readdirSync(dir).flatMap((name) => {
  const rel = base ? `${base}/${name}` : name;
  return statSync(join(dir, name)).isDirectory() ? walk(join(dir, name), rel) : [rel];
});
const files = walk('dist');
const batch = uploadBatch(files, remote);

if (args.has('--dry-run')) {
  console.log(batch.join('\n'));
  console.log(`\n${files.length} bestanden naar ${target}:${remote} (dry run, niets verstuurd)`);
  process.exit(0);
}

const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
const backup = join('deploy-backups', stamp);
mkdirSync(backup, { recursive: true });
console.log(`Back-up van ${remote} naar ${backup}…`);
sftp([`-get -r "${remote}/." "${backup}"`]);

console.log(`Uploaden: ${files.length} bestanden naar ${remote}…`);
if (!sftp(batch)) die(`upload mislukt. De back-up staat in ${backup}.`);
console.log(`Live. Back-up van de vorige versie: ${backup}`);
