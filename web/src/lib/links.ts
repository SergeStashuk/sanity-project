import { practiceAreaUrl } from './practiceAreas';
import type { Language } from '@/types';

export interface LinkTarget {
  _type: string;
  slug?: string;
  parentSlug?: string | null;
  language?: Language;
}

export interface SanityLink {
  label?: string;
  linkType?: 'internal' | 'external';
  external?: string;
  internal?: LinkTarget | null;
}

// GROQ projection for the `link` object
export const linkProjection = `{
  label,
  linkType,
  external,
  internal->{_type, "slug": slug.current, "parentSlug": parent->slug.current, language}
}`;

const prefixes: Record<string, string> = {
  attorney: '/attorneys',
  newsPost: '/news',
  newsCategory: '/news-category',
  video: '/videos',
};

// undefined = no target (or an unpublished page)
export function linkHref(link: SanityLink | null | undefined): string | undefined {
  if (!link) return undefined;
  if (link.linkType === 'external') return link.external || undefined;

  const page = link.internal;
  if (!page?.slug) return undefined;
  if (page._type === 'practiceArea') return practiceAreaUrl({ title: '', ...page, slug: page.slug });
  return `${prefixes[page._type] ?? ''}/${page.slug}/`;
}
