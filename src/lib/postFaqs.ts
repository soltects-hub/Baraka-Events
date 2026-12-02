import type { PostBlock } from './posts';

/**
 * Questions and answers from a post's visible "FAQs: …" section, for FAQPage
 * JSON-LD. The schema must mirror text the reader can see, so this only reads
 * blocks that already render on the page. Two formats are used in posts:
 *  - a question heading (`{ h: '…?' }`) followed by its answer paragraph(s);
 *  - a single paragraph that opens with the question (`'How …? Answer …'`).
 * The section ends at the first heading that is not a question.
 */
const plain = (s: string) =>
  s
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // markdown links -> their text
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();

export function extractPostFaqs(blocks: PostBlock[]): { q: string; a: string }[] {
  const start = blocks.findIndex((b) => b.h && /^FAQs?\b/i.test(b.h));
  if (start === -1) return [];
  const faqs: { q: string; a: string }[] = [];
  let pending: { q: string; a: string[] } | null = null;
  const flush = () => {
    if (pending && pending.a.length) faqs.push({ q: pending.q, a: plain(pending.a.join(' ')) });
    pending = null;
  };
  for (const b of blocks.slice(start + 1)) {
    if (b.h) {
      flush();
      if (!b.h.trim().endsWith('?')) break; // a new, non-FAQ section
      pending = { q: plain(b.h), a: [] };
      continue;
    }
    if (!b.p) continue;
    if (pending) {
      pending.a.push(b.p);
      continue;
    }
    const m = /^(.{10,200}?\?)\s+(.+)$/s.exec(b.p.trim());
    if (m) faqs.push({ q: plain(m[1]), a: plain(m[2]) });
  }
  flush();
  return faqs;
}
