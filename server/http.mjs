export const json = (value,status=200,headers={}) =>
  Response.json(value,{status,headers:{'cache-control':'no-store',...headers}});

export function validOrigin(request) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (!origin || !host) return false;
  try {
    const url = new URL(origin);
    const expectedProtocol = request.headers.get('x-forwarded-proto') || new URL(request.url).protocol.slice(0,-1);
    return url.host === host && url.protocol === expectedProtocol+':';
  } catch {
    return false;
  }
}

export async function readJson(request) {
  if (!request.headers.get('content-type')?.startsWith('application/json') || !request.body) return null;
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let text = '';
  try {
    for (;;) {
      const {done,value} = await reader.read();
      if (done) return JSON.parse(text+decoder.decode());
      size += value.length;
      if (size > 4096) {
        await reader.cancel();
        return null;
      }
      text += decoder.decode(value,{stream:true});
    }
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}
