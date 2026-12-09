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

export function waLink(teks: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(teks)}`;
}
