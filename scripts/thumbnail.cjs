// Jana thumbnail artikel (1200x675) dari frontmatter: label, chip, kategori, gambar.
// Guna: node scripts/thumbnail.cjs   (perlu Playwright). Output: src/assets/panduan/thumb-<slug>.jpg
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '..');
const dir = path.join(root, 'src/content/artikel');
const font = 'data:font/woff2;base64,' + fs.readFileSync(path.join(root, 'node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2')).toString('base64');
const fm = (s, k) => (s.match(new RegExp('^' + k + ':\\s*"?(.*?)"?\\s*$', 'm')) || [])[1];
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 675 } });
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.md'))) {
    const s = fs.readFileSync(path.join(dir, f), 'utf8');
    const slug = f.replace(/\.md$/, '');
    const img = path.resolve(dir, fm(s, 'gambar'));
    const data = 'data:image/jpeg;base64,' + fs.readFileSync(img).toString('base64');
    const kat = (fm(s, 'kategori') || 'Panduan harga') + ' 2026';
    const label = fm(s, 'label'), chip = fm(s, 'chip');
    await p.setContent(`<!doctype html><html><head><style>
      @font-face{font-family:M;src:url(${font}) format('woff2');font-weight:200 800}
      *{margin:0;box-sizing:border-box}body{width:1200px;height:675px;background:#0a0b0d;font-family:M;color:#fff;position:relative;overflow:hidden}
      .foto{position:absolute;right:0;top:0;width:640px;height:675px;background:url(${data}) center/cover}
      .foto:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#0a0b0d 0,rgba(10,11,13,.55) 28%,rgba(10,11,13,0) 60%),linear-gradient(0deg,rgba(10,11,13,.5),transparent 40%)}
      .isi{position:absolute;left:64px;top:56px;bottom:56px;width:600px;display:flex;flex-direction:column}
      .logo{font-weight:800;letter-spacing:.32em;font-size:20px}.logo span{color:#c9a86a}
      .kat{margin-top:auto;color:#c9a86a;font-weight:700;letter-spacing:.22em;text-transform:uppercase;font-size:20px}
      .kat:before{content:"";display:inline-block;width:40px;height:2px;background:#c9a86a;vertical-align:middle;margin-right:14px}
      h1{font-size:70px;line-height:1.02;font-weight:800;letter-spacing:-.02em;margin:18px 0 28px}
      .chip{align-self:flex-start;background:linear-gradient(135deg,#e6cf9f,#c9a86a);color:#0a0b0d;font-weight:800;font-size:26px;padding:12px 22px;border-radius:999px}
      .bawah{margin-top:auto;color:#9a9ea6;font-size:18px;letter-spacing:.06em}
    </style></head><body><div class="foto"></div><div class="isi">
      <div class="logo">IQBAL <span>RECON</span></div>
      <div class="kat">${kat}</div><h1>${label}</h1>${chip ? `<div class="chip">${chip}</div>` : ''}
      <div class="bawah">Alor Setar, Kedah · Waranti 8 tahun · Loan penuh</div></div></body></html>`);
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(100);
    await p.screenshot({ path: path.join(root, 'src/assets/panduan', `thumb-${slug}.jpg`), type: 'jpeg', quality: 88 });
    console.log('ok', slug);
  }
  await b.close();
})();
