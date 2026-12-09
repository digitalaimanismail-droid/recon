// Tukar semua nilai di sini sebelum laman dilancarkan.
export default {
  name: 'Nama Kedai Recon',          // TUKAR: nama kedai
  tagline: 'Kereta recon pilihan di Alor Setar',
  description: 'Stok kereta recon Alphard, Vellfire, Mini Cooper, Mercedes C200 dan Civic Type R FL5. Lihat gambar, spesifikasi dan tanya terus melalui WhatsApp.',
  url: 'https://contoh.com',          // TUKAR: domain sebenar
  lokasi: 'Alor Setar, Kedah',
  alamat: '',                          // TUKAR: alamat penuh kedai (untuk Google)
  whatsapp: '60123456789',             // TUKAR: nombor WhatsApp, format 60xxxxxxxxx tanpa + atau -
  mapsUrl: '',                         // TUKAR: pautan Google Maps / Google Business Profile
  // Model fokus. slug dipakai untuk URL /model/<slug>/
  model: [
    { slug: 'alphard', nama: 'Toyota Alphard' },
    { slug: 'vellfire', nama: 'Toyota Vellfire' },
    { slug: 'mini-cooper', nama: 'Mini Cooper' },
    { slug: 'mercedes-c200', nama: 'Mercedes-Benz C200' },
    { slug: 'civic-type-r-fl5', nama: 'Honda Civic Type R FL5' },
  ],
};
