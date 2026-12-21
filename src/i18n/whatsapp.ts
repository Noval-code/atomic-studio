import { SITE } from '../config/site';
import type { Lang } from './ui';

const messages = {
  id: {
    general: 'Halo Atomic Studio, saya ingin mendiskusikan proyek digital.',
    service: (title: string) =>
      `Halo Atomic Studio, saya tertarik dengan layanan ${title}. Bisa kita diskusikan?`,
    project: (title: string) =>
      `Halo Atomic Studio, saya melihat studi kasus ${title} dan ingin mendiskusikan proyek serupa.`,
  },
  en: {
    general: 'Hi Atomic Studio, I would like to discuss a digital project.',
    service: (title: string) =>
      `Hi Atomic Studio, I'm interested in your ${title} service. Could we talk about it?`,
    project: (title: string) =>
      `Hi Atomic Studio, I saw the ${title} case study and would like to discuss a similar project.`,
  },
} as const;

export function whatsappMessage(
  lang: Lang,
  kind?: { type: 'service' | 'project'; title: string },
): string {
  const set = messages[lang];
  if (!kind) return set.general;
  return set[kind.type](kind.title);
}

export function whatsappUrl(lang: Lang, kind?: { type: 'service' | 'project'; title: string }): string {
  const text = whatsappMessage(lang, kind);
  return `${SITE.whatsappHref}?text=${encodeURIComponent(text)}`;
}
