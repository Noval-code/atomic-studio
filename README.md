# Atomic Studio — Website Company Profile

Website statis bilingual (Indonesia / Inggris) untuk **Atomic Studio**, software house yang membangun website, aplikasi mobile, dan software kustom. Proyek ini sengaja fokus pada tiga hal: profil perusahaan, portofolio, dan kontak via WhatsApp.

- Bahasa Indonesia (default): `/`
- English: `/en/`
- Stack: [Astro](https://astro.build) 7, TypeScript strict, Tailwind CSS 4 (via `@tailwindcss/vite`)
- Tanpa backend, database, CMS, form, email, atau analytics.

## Menjalankan proyek

Butuh Node.js versi terbaru (proyek dikembangkan di Node 22+).

```bash
npm install
npm run dev        # server lokal di http://localhost:4321
npm run build      # build statis ke folder dist/
npm run preview    # pratinjau hasil build
npm run check      # cek tipe & diagnostik Astro
```

## Domain & `SITE_URL`

Saat `SITE_URL` belum diisi, situs tetap ter-build normal tanpa canonical, hreflang absolut, `og:url`, `og:image`, maupun sitemap.

```bash
# macOS / Linux
SITE_URL=https://atomicstudio.id npm run build

# PowerShell
$env:SITE_URL='https://atomicstudio.id'; npm run build
```

Jika `SITE_URL` tersedia, build otomatis mengaktifkan:

- `<link rel="canonical">` dan `hreflang` absolut (`id`, `en`, `x-default`)
- `og:url`, `og:image` (`/og-image.png`), dan `twitter:image`
- `sitemap-index.xml` + `sitemap-0.xml` lewat `@astrojs/sitemap`

Deploy cukup mengunggah isi folder `dist/` ke hosting statis mana pun. Hosting, domain, dan analytics belum ditentukan.

## Rute

| Halaman | Indonesia | English |
| --- | --- | --- |
| Beranda | `/` | `/en/` |
| Layanan | `/layanan/` | `/en/services/` |
| Portofolio | `/portofolio/` | `/en/portfolio/` |
| Studi kasus | `/portofolio/sekapahouse/` | `/en/portfolio/sekapahouse/` |
| Kontak | `/kontak/` | `/en/contact/` |
| 404 | `/404.html` | — |

Pemetaan rute ada di `src/i18n/routing.ts` (`routes`, `alternatePath`, `normalizePath`). Language switcher di header dan footer memakai peta ini agar selalu menuju halaman padanannya.

## Mengubah konten

### Layanan & portofolio (JSON)

- `src/content/services/{id,en}/*.json` — tiga layanan (Web, Mobile, Custom Software)
- `src/content/projects/{id,en}/*.json` — studi kasus portofolio

Skema divalidasi di `src/content.config.ts`. Setiap entri punya pasangan `id` dan `en` dengan `slug` yang sama.

> **Catatan draft Sekapahouse:** detail proyek Sekapahouse (tahun, peran, tantangan, pendekatan, hasil, cakupan) adalah **draft netral** karena detail asli belum diberikan. Halaman studi kasus menampilkan catatan draft secara eksplisit. Ganti isi `src/content/projects/id/sekapahouse.json` dan `src/content/projects/en/sekapahouse.json` dengan fakta sebenarnya, lalu hapus blok catatan draft di `src/views/ProjectPage.astro` dan teks `draftNote` di `src/i18n/ui.ts` bila sudah final.

### Teks antarmuka & meta SEO

Semua label navigasi, tombol, judul halaman, deskripsi meta, dan pesan WhatsApp ada di `src/i18n/ui.ts` (objek `id` dan `en`).

### Nomor WhatsApp

Diatur di satu tempat: `src/config/site.ts`.

```ts
export const SITE = {
  name: 'Atomic Studio',
  whatsappNumber: '6287713261059',
  whatsappDisplay: '+62 877-1326-1059',
  whatsappHref: 'https://wa.me/6287713261059',
} as const;
```

Pesan pembuka yang sudah terisi otomatis per halaman ada di `src/i18n/whatsapp.ts` (`?text=...`, terlokalisasi ID/EN).

### Menambah proyek portofolio

1. Tambahkan file JSON di `src/content/projects/id/` dan `src/content/projects/en/` dengan `slug` yang sama.
2. Halaman `/portofolio/<slug>/` dan `/en/portfolio/<slug>/` otomatis dibuat oleh `[slug].astro`.
3. Jika proyek memakai mockup cover baru, tambahkan di `ProjectCover.astro` dan perluas enum `cover` di `src/content.config.ts`.

## Logo & aset brand

Logo di situs ini adalah **aproksimasi SVG hasil rekreasi** dari logo "A + bintang" yang dilampirkan di chat; file logo aslinya belum ada di dalam workspace. Jika ingin memakai file asli, ganti di:

- `src/components/Logo.astro` — mark SVG inline + wordmark di header/footer
- `public/brand/logo-mark.svg` — mark untuk JSON-LD
- `public/favicon.svg` — favicon
- `src/components/CoreVisual.astro` & `src/components/Star.astro` — bintang/visual hero
- `public/og-image.png` — gambar Open Graph 1200×630 (bisa dibuat ulang dengan skrip sendiri atau diedit manual)

## Struktur singkat

```
src/
  components/   Header, Footer, Logo, CoreVisual, ProjectCover, dll.
  config/       site.ts (nama & WhatsApp)
  content/      services/ & projects/ (JSON id + en)
  i18n/         ui.ts (copy), routing.ts (peta rute), whatsapp.ts (pesan prefilled)
  layouts/      BaseLayout.astro (meta, OG, reveal, tombol salin)
  pages/        rute Astro (ID & EN)
  views/        HomePage, ServicesPage, PortfolioPage, ProjectPage, ContactPage
  styles/       global.css (token warna, tipografi, tombol, animasi, reduced motion)
public/         favicon.svg, brand/logo-mark.svg, og-image.png, robots.txt
```

## Catatan kualitas

- **Responsif:** diuji otomatis dari 320px sampai 1440px tanpa overflow horizontal; judul display panjang di-fit agar tidak terpotong atau pecah di tengah kata.
- **Aksesibilitas:** skip link, landmark, `aria-current`, dialog menu mobile native (`<dialog>` dengan `showModal`, Escape, fokus), dan `prefers-reduced-motion` untuk mematikan animasi dekoratif.
- **Interaksi:** menu mobile, language switcher, tombol salin nomor WhatsApp (dengan umpan balik label), dan semua tautan WhatsApp sudah diuji.
- **Tanpa dependensi eksternal runtime** selain tautan keluar ke `wa.me`; font di-host sendiri lewat `@fontsource`.

## Palet & tipografi

- Warna: near-black `#060606`, merah logo `#ff2222`, off-white `#f3eee4`, aksen acid `#d8ff47`.
- Font: **Anybody** (display lebar), **Space Grotesk** (body), **JetBrains Mono** (label/meta), **Instrument Serif** (hanya di mockup Sekapahouse).
