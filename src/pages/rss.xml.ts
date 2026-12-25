import { publicNotes, noteDate, noteSummary } from '../lib/notes';
import { site } from '../data/site';
import { t } from '../i18n';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function GET() {
  const items = publicNotes
    .map((item) => {
      const link = `${site.url}/notes/${item.slug}/`;
      const d = noteDate(item.tag);
      return `<item><title>${esc(item.title)}</title><link>${link}</link><guid>${link}</guid>${
        d ? `<pubDate>${d.toUTCString()}</pubDate>` : ''
      }<description>${esc(noteSummary(item))}</description></item>`;
    })
    .join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${esc(
    t.meta.title
  )}</title><link>${site.url}</link><description>${esc(
    t.meta.description
  )}</description><language>zh-TW</language>${items}</channel></rss>`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
