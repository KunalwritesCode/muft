import { D, profile, ask, allow, json, same, body, quota, today } from '../lib/muft.js';
const KEEP = Number(process.env.KEEP_FOR_PICKS || 30); // questions stop first, so choosing offers keeps working
export async function POST(req) {
  if (!same(req)) return json({ error: 'forbidden' }, 403);
  let b; try { b = await body(req); } catch { return json({ error: 'bad_request' }, 400); }
  const q = String(b?.q || '').trim().slice(0, 300); if (!q) return json({ error: 'bad_request' }, 400);
  if (!allow(req, 'a', 5)) return json({ error: 'busy' }, 429);
  if (quota.day === today() && quota.left !== null && quota.left < KEEP) return json({ error: 'busy' }, 429);
  try { return json({ text: await ask(profile(b), q, (Array.isArray(b.picks) ? b.picks : []).filter(i => D.ALL.has(i)).slice(0, 5)) }); }
  catch (e) { return json({ error: e.code === 'busy' ? 'busy' : 'unavailable' }, e.code === 'busy' ? 429 : 503); }
}
