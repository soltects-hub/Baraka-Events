/**
 * Build-time /llms.txt generator (https://llmstxt.org).
 *
 * A plain-Markdown index for AI assistants and LLM crawlers: who Baraka Events is,
 * where it works, and links to the pages that answer real buyer questions. Every
 * line is derived from data the site already renders (seoConfig, services, posts,
 * faqs), so the file cannot drift from the published content and makes no claim
 * the site does not already make. Prices and opening hours are deliberately left
 * out until the owner confirms them (task board O10, O1).
 *
 * Run automatically as part of `npm run build`, right after the sitemap.
 */
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { posts } from '../src/lib/posts';
import { services } from '../src/lib/services';
import { faqs } from '../src/lib/faqs';
import { publishedVenues } from '../src/lib/venues';
import { whatsAppUrl } from '../src/lib/whatsapp';
import { seoConfig } from '../src/seo';

const site = seoConfig.site.url;
const org = seoConfig.organization;
const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim();
// Prices stay out until the owner confirms them (O10): drop any clause that states a rupee amount.
const noPrices = (s: string) =>
  s
    .replace(/\bRs\.\s?/g, 'Rs\u00a0') // "Rs." is not a sentence end
    .split(/(?<=[.:;])\s+/)
    .filter((part) => !/\bRs\u00a0?\d|\bRs\.?\s?\d|PKR\s?\d/i.test(part))
    .join(' ')
    .replace(/:\s*$/, '.')
    .trim();

const lines: string[] = [];
lines.push(`# ${org.name}`);
lines.push('');
lines.push(`> ${seoConfig.site.description}`);
lines.push('');
lines.push('## Business facts');
lines.push(`- Name: ${org.name} (also written ${org.alternateName.join(', ')}). Not affiliated with businesses named "Al Baraka".`);
lines.push(`- Type: event planning and event management company`);
lines.push(`- Office: ${org.address.streetAddress}, ${org.address.addressLocality}, ${org.address.addressRegion}, Pakistan`);
lines.push(`- Areas served: ${org.areaServed.join(', ')}`);
lines.push(`- Phone and WhatsApp: ${org.contact.telephone}`);
lines.push(`- Email: ${org.contact.email}`);
lines.push(`- Founder and CEO: ${org.founder.name}`);
lines.push(`- Website: ${site}/`);
lines.push(`- Google Maps: ${org.mapUrl}`);
lines.push(`- Social profiles: ${org.sameAs.join(', ')}`);
lines.push('');
lines.push('## How to enquire');
lines.push(`- WhatsApp: ${whatsAppUrl('').replace(/\?text=$/, '')}`);
lines.push(`- Phone: ${org.contact.telephone}`);
lines.push(`- Enquiry form: ${site}/contact`);
lines.push('');
lines.push('## Services');
for (const s of services) lines.push(`- [${s.title}](${site}/services/${s.slug}): ${noPrices(plain(s.seoDescription))}`);
lines.push('');
lines.push('## Frequently asked questions');
for (const f of faqs) lines.push(`- ${plain(f.q)} ${noPrices(plain(f.a))}`);
lines.push('');
lines.push('## Guides');
for (const p of posts) lines.push(`- [${p.title}](${site}/blog/${p.slug}): ${noPrices(plain(p.excerpt))}`);
lines.push('');
lines.push('## Lahore venue guide (independent listings)');
lines.push('Public information about Lahore venues, compiled by Baraka Events. It is not an endorsement or partnership directory.');
for (const v of publishedVenues) lines.push(`- [${v.name}](${site}/venues/${v.slug}): ${v.category}, ${v.area}`);
lines.push('');
lines.push('## Key pages');
lines.push(`- [About](${site}/about)`);
lines.push(`- [All services](${site}/services)`);
lines.push(`- [Weddings, corporate and private events](${site}/experiences)`);
lines.push(`- [Portfolio](${site}/portfolio)`);
lines.push(`- [Photo gallery of real events](${site}/gallery)`);
lines.push(`- [Lahore venue guide](${site}/venues)`);
lines.push(`- [Guides and articles](${site}/blog)`);
lines.push(`- [Team](${site}/team)`);
lines.push(`- [Contact](${site}/contact)`);
lines.push('');

const out = resolve(process.cwd(), 'public/llms.txt');
writeFileSync(out, lines.join('\n'));
console.log(`llms.txt written: ${services.length} services, ${faqs.length} FAQs, ${posts.length} guides → ${out}`);
