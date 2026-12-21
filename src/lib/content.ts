import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type ServiceEntry = CollectionEntry<'services'>;
export type ProjectEntry = CollectionEntry<'projects'>;

export async function getServices(lang: Lang): Promise<ServiceEntry[]> {
  const entries = await getCollection('services', (entry) => entry.data.lang === lang);
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export async function getProjects(lang: Lang): Promise<ProjectEntry[]> {
  const entries = await getCollection('projects', (entry) => entry.data.lang === lang);
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export async function getFeaturedProjects(lang: Lang): Promise<ProjectEntry[]> {
  const projects = await getProjects(lang);
  return projects.filter((project) => project.data.featured);
}

export async function getProject(lang: Lang, slug: string): Promise<ProjectEntry | undefined> {
  const projects = await getProjects(lang);
  return projects.find((project) => project.data.slug === slug);
}
