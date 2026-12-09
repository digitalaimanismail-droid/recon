import { getCollection, type CollectionEntry } from 'astro:content';
import site from '../site.config.mjs';

export type Kereta = CollectionEntry<'kereta'>;

export async function semuaKereta(): Promise<Kereta[]> {
  const list = await getCollection('kereta');
  const susun = { ada: 0, tempah: 1, terjual: 2 } as const;
  return list.sort((a, b) => susun[a.data.status] - susun[b.data.status] || +b.data.tarikh - +a.data.tarikh);
}

export const namaModel = (slug: string) => site.model.find((m) => m.slug === slug)?.nama ?? slug;
export const rm = (n?: number) => (n ? 'RM ' + n.toLocaleString('en-MY') : 'Tanya harga');
export const km = (n?: number) => (n ? n.toLocaleString('en-MY') + ' km' : '');
export const labelStatus = { ada: 'Ada stok', tempah: 'Sudah ditempah', terjual: 'Terjual' } as const;

export const perks = ['Waranti 8 tahun, mileage tanpa had', 'Deposit rendah', 'Loan penuh boleh diuruskan', 'Penghantaran seluruh Malaysia'];

export function waLink(teks: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(teks)}`;
}

// Anggaran bulanan sama seperti kalkulator: deposit 10%, 2.6% rata, 7 tahun (sama seperti web lama).
export const bulanan = (harga: number, dp = 0.1, kadar = 2.6, tahun = 7) => {
  const p = harga * (1 - dp);
  return Math.ceil((p + p * kadar / 100 * tahun) / (tahun * 12));
};

// Semua butang hubungi pergi ke borang (lead berkualiti), bukan terus ke WhatsApp.
export function hubungi(o: { kereta?: string; model?: string; tujuan?: string } = {}) {
  const q = new URLSearchParams(Object.entries(o).filter(([, v]) => v) as [string, string][]).toString();
  return '/hubungi/' + (q ? '?' + q : '') + '#borang';
}
export const semakLoan = (kereta?: string) => '/semak-loan/' + (kereta ? '?kereta=' + encodeURIComponent(kereta) : '') + '#borang';
