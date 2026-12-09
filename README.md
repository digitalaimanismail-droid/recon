# kereta-recon

Laman statik (Astro) untuk jual kereta recon. Tiada server, tiada database. Pelawat tanya terus melalui WhatsApp.

## Tukar dulu
`src/site.config.mjs`: nama kedai, domain, nombor WhatsApp, alamat, pautan Google Maps.

## Tambah kereta
1. Buat folder gambar `src/assets/kereta/<slug>/` dan letak foto (JPG terus dari telefon pun boleh; build akan resize dan tukar ke WebP).
2. Salin `src/content/kereta/toyota-alphard-contoh.md` jadi `src/content/kereta/<slug>.md`, tukar maklumat dan senarai gambar.
3. Kereta terjual: tukar `status: terjual` (kekal sebagai bukti jualan) atau padam fail.
4. Stok awal diimport dari laman lama (iqbalhakim.my) pada 9 Dis 2026.

Medan `harga` boleh dikosongkan, laman akan tulis "Tanya harga".

## Jalankan
```
npm install
npm run dev      # http://localhost:4321
npm run build    # hasil dalam dist/
```

## Hosting
Sambung repo ini ke Cloudflare Pages (percuma). Build command `npm run build`, output `dist`. Setiap push ke `main` terus naik.
