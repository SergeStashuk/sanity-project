// what the queries return

export type Language = 'en' | 'es';

export interface PortableTextBlock {
  _type: 'block';
  _key: string;
  style?: string;
  children?: { _type: string; _key: string; text?: string; marks?: string[] }[];
  markDefs?: { _type: string; _key: string; href?: string }[];
  listItem?: string;
  level?: number;
}

export interface PageLink {
  title: string;
  slug: string;
  parentSlug?: string | null;
  language?: Language;
}

export interface Office {
  name: string;
  address?: string;
  directionsLink?: string;
  // whole <iframe> code from Google Maps
  mapEmbed?: string;
}

export interface TestimonialItem {
  clientName: string;
  title?: string;
  quote?: string;
}

export interface CtaBoxBlock {
  _type: 'ctaBox';
  _key: string;
}

export interface ClosingBoxBlock {
  _type: 'closingBox';
  _key: string;
  heading: string;
  body?: PortableTextBlock[];
  youtubeUrl?: string;
}

export interface TestimonialsBlock {
  _type: 'testimonialsBlock';
  _key: string;
  testimonials?: (TestimonialItem | null)[];
}

export interface YouTubeVideoBlock {
  _type: 'youtubeVideo';
  _key: string;
  url: string;
}

export type PracticeAreaBody = (
  | PortableTextBlock
  | CtaBoxBlock
  | ClosingBoxBlock
  | TestimonialsBlock
  | YouTubeVideoBlock
)[];

export interface PracticeAreaPage {
  _id: string;
  _updatedAt: string;
  title: string;
  slug: string;
  language: Language;
  hero?: { heading?: string; intro?: PortableTextBlock[] };
  introText?: string;
  showToc?: boolean;
  body?: PracticeAreaBody;
  parent?: PageLink | null;
  reviewedBy?: { name: string; slug?: string } | null;
  lastUpdated?: string;
  office?: Office | null;
  relatedPages?: (PageLink | null)[];
  seo?: { metaTitle?: string; metaDescription?: string; noindex?: boolean } | null;
}

export interface SiteSettings {
  bottomCtaText?: string;
  defaultOffice?: Office | null;
  defaultRelatedPages?: (PageLink | null)[];
}
