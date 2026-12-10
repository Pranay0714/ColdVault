import {mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {DatabaseSync} from 'node:sqlite';

const slot = Symbol.for('coldvault.practice.storage');
export function storage() {
  return globalThis[slot] ??= openStorage();
}

function openStorage() {
  const directory = join(process.cwd(),'.storage');
  mkdirSync(directory,{recursive:true,mode:0o700});
  const db = new DatabaseSync(join(directory,'coldvault.sqlite'));
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS practice_accounts (
      id TEXT PRIMARY KEY, email TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL,
      enabled INTEGER NOT NULL DEFAULT 1, access_version TEXT NOT NULL, created_at TEXT NOT NULL,
      revision INTEGER NOT NULL DEFAULT 0, data TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS practice_sessions (id TEXT PRIMARY KEY, account TEXT NOT NULL, version TEXT NOT NULL, expires INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS practice_attempts (bucket TEXT PRIMARY KEY, count INTEGER NOT NULL, expires INTEGER NOT NULL);
  `);
  const local = {
    create(account) {
      return db.prepare('INSERT OR IGNORE INTO practice_accounts (id,email,password_hash,access_version,created_at,data) VALUES (?,?,?,?,?,?)')
        .run(account.id,account.email,account.password_hash,account.access_version,account.created_at,JSON.stringify(account.data)).changes===1;
    },
    byEmail: email=>db.prepare('SELECT id,email,password_hash,enabled,access_version FROM practice_accounts WHERE email=?').get(email),
    byId: id=>db.prepare('SELECT id,email,enabled,access_version FROM practice_accounts WHERE id=?').get(id),
    list: ()=>db.prepare('SELECT id,email,enabled,created_at FROM practice_accounts ORDER BY created_at DESC').all(),
    setAccess: (id,enabled,version)=>db.prepare('UPDATE practice_accounts SET enabled=?,access_version=? WHERE id=?').run(Number(enabled),version,id).changes===1,
    read(id) {
      const row = db.prepare('SELECT revision,data FROM practice_accounts WHERE id=? AND enabled=1').get(id);
      return row ? {revision:row.revision,data:JSON.parse(row.data)} : null;
    },
    write: (id,revision,data)=>db.prepare('UPDATE practice_accounts SET data=?,revision=revision+1 WHERE id=? AND revision=? AND enabled=1').run(JSON.stringify(data),id,revision).changes===1,
  };
  const accounts = process.env.SUPABASE_URL || process.env.SUPABASE_SECRET_KEY ? supabase(process.env) : local;
  return {...accounts,
    addSession(id,account,version,expires) {
      db.prepare('DELETE FROM practice_sessions WHERE expires<=?').run(Date.now());
      db.prepare('INSERT INTO practice_sessions VALUES (?,?,?,?)').run(id,account,version,expires);
    },
    session: id=>db.prepare('SELECT account,version FROM practice_sessions WHERE id=? AND expires>?').get(id,Date.now()),
    removeSession: id=>db.prepare('DELETE FROM practice_sessions WHERE id=?').run(id),
    attempt(bucket,now,window) {
      db.prepare('DELETE FROM practice_attempts WHERE expires<=?').run(now);
      return db.prepare(`INSERT INTO practice_attempts VALUES (?,1,?)
        ON CONFLICT(bucket) DO UPDATE SET count=count+1 RETURNING count`).get(bucket,now+window).count;
    },
    clearAttempts: bucket=>db.prepare('DELETE FROM practice_attempts WHERE bucket=?').run(bucket),
  };
}

function supabase(env) {
  const url = new URL('/rest/v1/coldvault_practice_accounts',env.SUPABASE_URL);
  if (url.protocol!=='https:' || !/^[a-z0-9]+[.]supabase[.]co$/.test(url.hostname) ||
      url.port || !env.SUPABASE_SECRET_KEY?.startsWith('sb_secret_')) throw Error('Supabase configuration is incomplete.');
  const headers = {apikey:env.SUPABASE_SECRET_KEY,'content-type':'application/json'};
  async function request(method,query,body,prefer) {
    const target = new URL(url);
    target.search = new URLSearchParams(query).toString();
    const controller = new AbortController();
    const timer = setTimeout(()=>controller.abort(),10000);
    try {
      const options = {
        method,headers:prefer ? {...headers,prefer} : headers,body:body ? JSON.stringify(body) : undefined,
        redirect:'manual',signal:controller.signal,
      };
      let res = await fetch(target.href,options);
      if (res.status>=300 && res.status<400) {
        const location = res.headers.get('location');
        const next = location ? new URL(location,target) : null;
        const sameEndpoint = next?.origin===target.origin &&
          next.pathname.replace(/\/$/,'')===target.pathname;
        if (!sameEndpoint || (method!=='GET' && ![307,308].includes(res.status))) {
          const host = next && /^[a-z0-9.-]+$/i.test(next.hostname) ? next.hostname : 'unknown';
          throw Error('Supabase redirect refused ('+res.status+' '+host+').');
        }
        if (res.body) await res.body.cancel();
        next.search = target.search;
        res = await fetch(next.href,options);
      }
      if (!res.ok) throw Error('Supabase workspace request failed ('+res.status+').');
      if (res.status!==204 && (method!=='POST' || prefer?.includes('return=representation'))) return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }
  const fields = 'id,email,enabled,access_version';
  const one = async (query)=>(await request('GET',query))[0];
  return {
    async create(account) {
      const rows = await request('POST',{on_conflict:'email',select:'id'},account,'resolution=ignore-duplicates,return=representation');
      return rows.length===1;
    },
    byEmail: email=>one({email:'eq.'+email,select:fields+',password_hash'}),
    byId: id=>one({id:'eq.'+id,select:fields}),
    list: ()=>request('GET',{select:'id,email,enabled,created_at',order:'created_at.desc'}),
    async setAccess(id,enabled,version) {
      return (await request('PATCH',{id:'eq.'+id,select:'id'},{enabled,access_version:version},'return=representation')).length===1;
    },
    read: id=>one({id:'eq.'+id,enabled:'eq.true',select:'revision,data'}),
    async write(id,revision,data) {
      return (await request('PATCH',{id:'eq.'+id,revision:'eq.'+revision,enabled:'eq.true',select:'id'},
        {revision:revision+1,data},'return=representation')).length===1;
    },
  };
}
