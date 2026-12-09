// Tukar semua nilai di sini sebelum laman dilancarkan.
export default {
  name: 'Iqbal Recon',
  ejen: 'Iqbal',
  tagline: 'Kereta recon premium di Alor Setar',
  description: 'Stok kereta recon di Alor Setar: Vellfire, Civic Type R FL5, Mercedes C200, Stepwagon, Voxy, Porsche Macan dan lagi. Lihat gambar, spesifikasi dan tanya terus melalui WhatsApp.',
  url: 'https://iqbal-recon.pages.dev', // tukar ke domain sebenar bila ada
  lokasi: 'Alor Setar, Kedah',
  alamat: '',                          // TUKAR: alamat penuh kedai (untuk Google)
  syarikat: 'Edaran Idaman Suri Sdn Bhd',   // Iqbal ialah ejen jualan untuk syarikat ini (showroom)
  whatsapp: '60134107845',             // format 60xxxxxxxxx tanpa + atau -
  mapsUrl: 'https://maps.google.com/?q=39X6%2B6W+Alor+Setar,+Kedah', // tukar ke pautan Google Business Profile bila siap
  // Model fokus. slug dipakai untuk URL /model/<slug>/
  model: [
    { slug: 'alphard', nama: 'Toyota Alphard' },
    { slug: 'vellfire', nama: 'Toyota Vellfire' },
    { slug: 'mini-cooper', nama: 'Mini Cooper' },
    { slug: 'mercedes-c200', nama: 'Mercedes-Benz C200' },
    { slug: 'civic-type-r-fl5', nama: 'Honda Civic Type R FL5' },
    { slug: 'stepwagon', nama: 'Honda Stepwagon' },
    { slug: 'voxy', nama: 'Toyota Voxy' },
    { slug: 'porsche-macan', nama: 'Porsche Macan' },
    { slug: 'mercedes-cla', nama: 'Mercedes-Benz CLA' },
    { slug: 'mercedes-a-class', nama: 'Mercedes-Benz A-Class' },
  ],
};
