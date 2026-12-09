import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import site from './site.config.mjs';

const modelSlugs = site.model.map((m) => m.slug) as [string, ...string[]];

const kereta = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/kereta' }),
  schema: ({ image }) =>
    z.object({
      tajuk: z.string(),                         // cth "Toyota Alphard 2.5 SC"
      model: z.enum(modelSlugs),
      ref: z.string().optional(),                // no. rujukan stok
      tahun: z.number().optional(),              // tahun dibuat
      tahunDaftar: z.number().optional(),        // tahun daftar Malaysia (unreg = kosong)
      mileage: z.number().optional(),            // km
      gred: z.string().optional(),               // gred lelong, cth "4.5B"
      enjin: z.string().optional(),
      keadaan: z.string().optional(),            // cth Good, Like new
      warna: z.string().optional(),
      harga: z.number().optional(),              // RM. Kosong = "Tanya harga"
      status: z.enum(['ada', 'tempah', 'terjual']).default('ada'),
      contoh: z.boolean().default(false),        // true = data contoh, noindex
      gambar: z.array(image()).min(1),
      youtube: z.string().optional(),            // ID video YouTube sahaja
      tarikh: z.coerce.date(),                   // tarikh masuk stok (susunan)
    }),
});

const artikel = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/artikel' }),
  schema: ({ image }) => z.object({
    tajuk: z.string(),                           // H1 + title
    label: z.string(),                           // teks besar thumbnail, cth "Harga Vellfire Recon"
    chip: z.string().optional(),                 // pelekat harga thumbnail, cth "dari RM120k"
    kategori: z.string().default('Panduan harga'),
    gambar: image(),                             // gambar utama
    gambarAlt: z.string(),
    kredit: z.string(),                          // cth "Foto: stok Iqbal Recon" / "Foto: Pexels"
    thumbnail: image().optional(),               // dijana oleh scripts/thumbnail.cjs
    susunan: z.number().default(50),
    deskripsi: z.string().max(170),
    model: z.enum(modelSlugs).optional(),        // stok berkaitan
    terbit: z.coerce.date(),
    kemaskini: z.coerce.date().optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    draf: z.boolean().default(false),
  }),
});

export const collections = { kereta, artikel };
