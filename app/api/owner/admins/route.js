import {randomUUID} from 'node:crypto';
import {identity} from '../../../../server/auth.mjs';
import {json,readJson,validOrigin} from '../../../../server/http.mjs';

export const runtime = 'nodejs';

export async function GET(request) {
  try {
    const user = await identity(request);
    if (!user) return json({error:'Owner sign-in is required.'},401);
    if (user.role!=='owner') return json({error:'Only the owner can manage admins.'},403);
    return json(await user.db.list());
  } catch {
    return json({error:'Could not load registered admins.'},503);
  }
}

export async function POST(request) {
  if (!validOrigin(request)) return json({error:'Invalid request origin.'},403);
  try {
    const user = await identity(request);
    if (!user) return json({error:'Owner sign-in is required.'},401);
    if (user.role!=='owner') return json({error:'Only the owner can manage admins.'},403);
    const input = await readJson(request);
    if (!/^[a-f0-9-]{36}$/.test(input?.id ?? '') || typeof input?.enabled!=='boolean') return json({error:'Choose a valid account and status.'},400);
    if (!await user.db.setAccess(input.id,input.enabled,randomUUID())) return json({error:'Account not found.'},404);
    return json({ok:true});
  } catch {
    return json({error:'Could not update admin access.'},503);
  }
}
