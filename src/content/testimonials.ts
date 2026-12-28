import type { Lang } from '../i18n/ui';

// Suggested wording for review. Set approved to true only after the client
// approves the quote and attribution. Approved entries appear in production.
export interface Testimonial {
  organization: string;
  project: string;
  attribution: Record<Lang, string>;
  quote: Record<Lang, string>;
  approved: boolean;
}

export const testimonials: Testimonial[] = [
  {
    organization: 'Sekapahouse',
    project: 'sekapahouse',
    attribution: { id: 'Pemilik Sekapahouse', en: 'Sekapahouse owner' },
    quote: {
      id: 'Website ini membantu kami memperkenalkan Sekapahouse, menampilkan menu, dan memberi pengunjung akses ke layanan kami dengan lebih mudah.',
      en: 'The website helps us introduce Sekapahouse, present our menu, and give visitors easier access to our services.',
    },
    approved: true,
  },
  {
    organization: 'Nutrilicious Food',
    project: 'nutrilicious-food',
    attribution: { id: 'Pemilik Nutrilicious Food', en: 'Nutrilicious Food owner' },
    quote: {
      id: 'Pelanggan bisa melihat pilihan katering dan menyesuaikan pesanan melalui website. Fitur chatbot juga membantu menjawab pertanyaan seputar layanan kami.',
      en: 'Customers can browse catering options and customize their orders on the website. The chatbot also helps answer questions about our service.',
    },
    approved: true,
  },
  {
    organization: 'Komerce',
    project: 'cekwa',
    attribution: { id: 'Perwakilan Komerce', en: 'Komerce representative' },
    quote: {
      id: 'Cekwa.id menyatukan informasi kondisi akun dan rekomendasi keamanan dalam tampilan yang mudah dipahami tim kami.',
      en: 'Cekwa.id brings account information and security recommendations together in a view our team can understand easily.',
    },
    approved: true,
  },
];
