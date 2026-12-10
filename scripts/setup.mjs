import {randomBytes,scryptSync} from 'node:crypto';
import {appendFileSync,existsSync,readFileSync,writeFileSync} from 'node:fs';

const email = (process.argv[2] || 'owner@coldvault.local').trim().toLowerCase();
if (!/^[a-z0-9._+-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/.test(email)) throw Error('Enter a valid owner email.');
const path = '.env.local';
const existing = existsSync(path);
if (existing && /^\s*COLDVAULT_OWNER_(EMAIL|PASSWORD_HASH)\s*=/m.test(readFileSync(path,'utf8'))) {
  console.error('Owner settings already exist. Your configuration was preserved.');
  process.exit(1);
}
const password = randomBytes(24).toString('base64url');
const salt = randomBytes(16).toString('hex');
const hash = salt+':'+scryptSync(password,salt,64).toString('hex');
const owner = `COLDVAULT_OWNER_EMAIL=${email}\nCOLDVAULT_OWNER_PASSWORD_HASH=${hash}\n`;
if (existing) appendFileSync(path,'\n'+owner);
else writeFileSync(path,owner,{flag:'wx',mode:0o600});
console.log('Owner email: '+email);
console.log('Owner password: '+password);
console.log('Save this password privately. The project stores only its hash.');
