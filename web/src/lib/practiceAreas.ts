import { sanityClient } from './sanity';
import { practiceAreaPageQuery } from './queries';
import type {
  Language,
  Office,
  PageLink,
  PracticeAreaBody,
  PracticeAreaPage,
  SiteSettings,
  TestimonialItem,
  TestimonialsBlock,
} from '@/types';

const RELATED_PAGES_COUNT = 6;

interface PracticeAreaPageResult {
  page: PracticeAreaPage | null;
  settings: SiteSettings | null;
  fallbackRelatedPages: PageLink[];
  featuredTestimonials: TestimonialItem[];
}

// URL of a practice area: /slug/ or /parent/slug/, with /es/ in front for Spanish.
export function practiceAreaUrl(link: PageLink): string {
  const prefix = link.language === 'es' ? '/es' : '';
  return link.parentSlug ? `${prefix}/${link.parentSlug}/${link.slug}/` : `${prefix}/${link.slug}/`;
}

// /car-accident-lawyer/ or /es/car-accident-lawyer/head-on/ -> language, parent slug, slug
export function parsePracticeAreaPath(path: string) {
  const parts = path.split('/').filter(Boolean);
  const language: Language = parts[0] === 'es' ? 'es' : 'en';
  if (language === 'es') parts.shift();
  if (parts.length === 1) return { language, parentSlug: '', slug: parts[0] };
  if (parts.length === 2) return { language, parentSlug: parts[0], slug: parts[1] };
  return null;
}

// Unpublished references come back as null. Drop them, the current page,
// and pages in the other language (Site Settings defaults can be either).
function cleanLinks(links: (PageLink | null)[] | null | undefined, page: PracticeAreaPage): PageLink[] {
  return (links ?? []).filter(
    (link): link is PageLink =>
      !!link?.slug && link.slug !== page.slug && link.language === page.language,
  );
}

// Testimonial blocks with nothing picked fall back to the featured testimonials.
function resolveBody(
  body: PracticeAreaBody | undefined,
  featuredTestimonials: TestimonialItem[],
): PracticeAreaBody {
  return (body ?? []).map((node) => {
    if (node._type === 'testimonialsBlock') {
      const block = node as TestimonialsBlock;
      const picked = (block.testimonials ?? []).filter((t): t is TestimonialItem => !!t);
      return { ...block, testimonials: picked.length ? picked : featuredTestimonials };
    }
    return node;
  });
}

// office: page -> Site Settings default
// related pages: page picks -> Site Settings defaults -> first main pages by title
export async function fetchPracticeAreaPage(path: string) {
  const parsed = parsePracticeAreaPath(path);
  if (!parsed) return null;

  const { page, settings, fallbackRelatedPages, featuredTestimonials } =
    await sanityClient.fetch<PracticeAreaPageResult>(practiceAreaPageQuery, {
      ...parsed,
      fallbackCount: RELATED_PAGES_COUNT,
    });
  if (!page) return null;

  const office: Office | null = page.office ?? settings?.defaultOffice ?? null;

  const picked = cleanLinks(page.relatedPages, page);
  const defaults = cleanLinks(settings?.defaultRelatedPages, page);
  const relatedPages = picked.length ? picked : defaults.length ? defaults : fallbackRelatedPages;

  const body = resolveBody(page.body, featuredTestimonials ?? []);

  return { page, settings, office, relatedPages, body };
}
