import type { PortableTextBlock, PracticeAreaBody } from '@/types';

export interface TocItem {
  id: string;
  text: string;
}

// same anchors as WordPress: "Deadlines After a Crash" -> "deadlines-after-a-crash"
export function slugify(text: string): string {
  return text
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/['\u2019]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// plain text of a block
export function blockText(block: PortableTextBlock): string {
  const children = (block.children ?? []) as { text?: string }[];
  return children.map((child) => child.text ?? '').join('').trim();
}

// every H2 + the closing box heading
export function extractToc(body: PracticeAreaBody | undefined): TocItem[] {
  const items: TocItem[] = [];
  for (const node of body ?? []) {
    let text = '';
    if (node._type === 'block' && node.style === 'h2') text = blockText(node as PortableTextBlock);
    else if (node._type === 'closingBox') text = (node as { heading?: string }).heading ?? '';
    if (text) items.push({ id: slugify(text), text });
  }
  return items;
}
