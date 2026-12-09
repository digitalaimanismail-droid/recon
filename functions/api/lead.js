// Cloudflare Pages Function: simpan lead dari borang ke D1 (binding DB).
const MEDAN = ['jenis', 'nama', 'telefon', 'kereta', 'bajet', 'bayaran', 'bila', 'negeri', 'gaji', 'komitmen', 'deposit', 'kerja', 'mesej', 'sumber', 'utm', 'gclid'];
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json' } });

export async function onRequestPost({ request, env }) {
  let d;
  try { d = await request.json(); } catch { return json({ ok: false, ralat: 'format' }, 400); }
  if (d.laman) return json({ ok: true }); // honeypot: bot isi medan tersembunyi
  const v = {};
  for (const k of MEDAN) v[k] = String(d[k] ?? '').trim().slice(0, k === 'mesej' ? 1000 : 200);
  const tel = v.telefon.replace(/[^\d+]/g, '');
  if (v.nama.length < 2 || !/^(\+?60|0)1\d{7,9}$/.test(tel)) return json({ ok: false, ralat: 'medan' }, 400);
  v.telefon = tel;
  if (!env.DB) return json({ ok: false, ralat: 'tiada-db' }, 500);
  await env.DB.prepare(`INSERT INTO lead (${MEDAN.join(',')}, ip_negara) VALUES (${MEDAN.map(() => '?').join(',')}, ?)`)
    .bind(...MEDAN.map((k) => v[k]), request.cf?.country ?? '').run();
  return json({ ok: true });
}
