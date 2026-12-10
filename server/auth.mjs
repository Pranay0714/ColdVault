import {createHash, randomBytes, randomUUID, scrypt, timingSafeEqual} from 'node:crypto';
import {promisify} from 'node:util';
import {seed} from '../app/model.mjs';
import {json,readJson,validOrigin} from './http.mjs';
import {storage} from './storage.mjs';

const derive = promisify(scrypt);
const cookieName = 'coldvault_session';
const sessionSeconds = 8 * 60 * 60;
const digest = value => createHash('sha256').update(value).digest('hex');
const emailValue = value => typeof value==='string' ? value.trim().toLowerCase() : '';
const validEmail = value => value.length<=254 && /^[a-z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(value);

function ownerAccount() {
  const email = emailValue(process.env.COLDVAULT_OWNER_EMAIL);
  const password_hash = process.env.COLDVAULT_OWNER_PASSWORD_HASH ?? '';
  if (!validEmail(email) || !/^[a-f0-9]{32}:[a-f0-9]{128}$/.test(password_hash)) return null;
  return {id:'owner',email,password_hash,enabled:true,access_version:digest(email+':'+password_hash)};
}

function getToken(request) {
  const token = request.cookies.get(cookieName)?.value;
  return /^[a-f0-9]{64}$/.test(token ?? '') ? token : null;
}

function cookie(request,value,maxAge) {
  const secure = new URL(request.headers.get('origin')).protocol === 'https:';
  return cookieName+'='+value+'; Path=/; HttpOnly; SameSite=Lax; Max-Age='+maxAge+(secure?'; Secure':'');
}

export async function identity(request) {
  const token = getToken(request);
  if (!token) return null;
  const db = storage();
  const session = db.session(digest(token));
  if (!session) return null;
  const isOwner = session.account === 'owner';
  const account = isOwner ? ownerAccount() : await db.byId(session.account);
  if (!account?.enabled || account.access_version!==session.version) return null;
  return {id:account.id,email:account.email,role:isOwner?'owner':'admin',db};
}

function startSession(request,db,account,role) {
  const old = getToken(request);
  if (old) db.removeSession(digest(old));
  const token = randomBytes(32).toString('hex');
  db.addSession(digest(token),account.id,account.access_version,Date.now()+sessionSeconds*1000);
  return json({ok:true,role},200,{'set-cookie':cookie(request,token,sessionSeconds)});
}

async function passwordHash(password,salt=randomBytes(16).toString('hex')) {
  const hash = await derive(password,salt,64);
  return salt+':'+hash.toString('hex');
}

export async function register(request) {
  if (!validOrigin(request)) return json({error:'Invalid request origin.'},403);
  const input = await readJson(request);
  const email = emailValue(input?.email);
  const password = input?.password;
  if (!validEmail(email) || typeof password!=='string' || password.length<8 || password.length>256) {
    return json({error:'Enter a valid email and a password of 8 to 256 characters.'},400);
  }
  try {
    const db = storage();
    const signupBucket = 'signup:'+digest((request.headers.get('x-forwarded-for') ?? 'local').split(',').at(-1).trim());
    if (db.attempt(signupBucket,Date.now(),300000)>15) return json({error:'Too many registration attempts. Try again in five minutes.'},429);
    if (email===emailValue(process.env.COLDVAULT_OWNER_EMAIL)) return json({error:'This email is unavailable for registration.'},409);
    const account = {
      id:randomUUID(),email,password_hash:await passwordHash(password),access_version:randomUUID(),
      created_at:new Date().toISOString(),data:structuredClone(seed),
    };
    if (!await db.create(account)) return json({error:'This email is already registered. Sign in instead.'},409);
    return startSession(request,db,account,'admin');
  } catch {
    return json({error:'Could not create the account. Check database configuration and try again.'},503);
  }
}

export async function login(request) {
  if (!validOrigin(request)) return json({error:'Invalid request origin.'},403);
  const input = await readJson(request);
  const email = emailValue(input?.email);
  if (!validEmail(email) || typeof input?.password!=='string' || input.password.length>256) {
    return json({error:'Enter an email and password.'},400);
  }
  const owner = input.owner===true;
  try {
    const db = storage();
    const bucket = 'login:'+digest((owner?'owner:':'admin:')+email);
    if (db.attempt(bucket,Date.now(),300000)>12) return json({error:'Too many attempts. Try again in five minutes.'},429);
    const account = owner ? ownerAccount() : await db.byEmail(email);
    if (owner && !account) return json({error:'Owner access needs to be configured on the server.'},503);
    const [salt,expected] = (account?.password_hash ?? '0'.repeat(32)+':'+ '0'.repeat(128)).split(':');
    const [,actual] = (await passwordHash(input.password,salt)).split(':');
    if (!timingSafeEqual(Buffer.from(expected,'hex'),Buffer.from(actual,'hex')) || !account?.enabled || account.email!==email) {
      return json({error:'Invalid email or password, or the account is disabled.'},401);
    }
    db.clearAttempts(bucket);
    return startSession(request,db,account,owner?'owner':'admin');
  } catch {
    return json({error:'The database is unavailable.'},503);
  }
}

export async function logout(request) {
  if (!validOrigin(request)) return json({error:'Invalid request origin.'},403);
  try {
    const token = getToken(request);
    if (token) storage().removeSession(digest(token));
    return json({ok:true},200,{'set-cookie':cookie(request,'',0)});
  } catch {
    return json({error:'Could not sign out. Try again.'},503);
  }
}
