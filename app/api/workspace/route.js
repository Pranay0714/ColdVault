import {apply} from '../../model.mjs';
import {identity} from '../../../server/auth.mjs';
import {json,readJson,validOrigin} from '../../../server/http.mjs';

export const runtime = 'nodejs';

export async function GET(request) {
  try {
    const user = await identity(request);
    if (!user) return json({error:'Sign in to access ColdVault.'},401);
    if (user.role!=='admin') return json({error:'Sign in with a practice account to use this dashboard.'},403);
    const {db,id} = user;
    const row = await db.read(id);
    return row ? json(row.data) : json({error:'Account unavailable.'},403);
  } catch {
    return json({error:'The database is unavailable.'},503);
  }
}

export async function POST(request) {
  if (!validOrigin(request)) return json({error:'Invalid request origin.'},403);
  try {
    const user = await identity(request);
    if (!user) return json({error:'Sign in to access ColdVault.'},401);
    if (user.role!=='admin') return json({error:'Sign in with a practice account to use this dashboard.'},403);
    const {db,id} = user;
    const action = await readJson(request);
    const row = await db.read(id);
    if (!row) return json({error:'Account unavailable.'},403);
    const {revision,data} = row;
    const mutation = action?.mutation;
    const recent = data.recentMutations ?? [];
    if (mutation && recent.includes(mutation)) return json(data);
    try { apply(data,action,user.email); }
    catch (error) { return json({error:error.message},error.code==='STALE_RECORD'?409:400); }
    if (mutation) data.recentMutations = [mutation,...recent].slice(0,100);
    if (!await db.write(id,revision,data)) return json({error:'A newer update was saved. Refresh and try again.'},409);
    return json(data);
  } catch {
    return json({error:'The database is unavailable.'},503);
  }
}
