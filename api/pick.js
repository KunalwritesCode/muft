import { C, D, today, profile, pick, allow, json, same, body } from '../lib/muft.js';
// GET  /api/pick?study=law&needs=job,notes   tapped answers only, so one AI answer serves everyone for up to a week
// POST /api/pick {study, needs, text, have}  when the student typed something or already has offers
export async function GET(req) {
  const u = new URL(req.url, 'http://x'), q = u.searchParams, study = q.get('study') || '', needs = (q.get('needs') || '').split(',').filter(Boolean);
  const p = profile({ study, needs }), order = C.NEED.map(n => n[1]), want = `study=${study}&needs=${order.filter(k => p.needs.includes(k)).join(',')}`;
  // Only the exact, sorted form is answered. Otherwise extra words in the address would dodge the cache and burn the free quota.
  if (!p.study || !p.needs.length || decodeURIComponent(u.search.slice(1)) !== want) return json({ error: 'bad_request' }, 400);
  const r = await pick(p);
  if (r.source !== 'ai') return json(r, 200, 'public, s-maxage=120');
  const ends = D.EV.filter(x => x.by >= today()).map(x => Date.parse(x.by + 'T23:59:59+05:30')), secs = Math.max(300, Math.floor((Math.min(Date.now() + 6048e5, ...ends) - Date.now()) / 1000));
  return json(r, 200, `public, max-age=0, s-maxage=${secs}`);
}
