import { publicNotes, noteSummary } from '../lib/notes';
import { site } from '../data/site';
import { t } from '../i18n';

/** 給 AI 搜尋與助理讀的網站摘要（llms.txt 格式）。 */
export function GET() {
  const lines = [
    `# ${site.brand}`,
    '',
    `> ${t.meta.description}`,
    '',
    t.footer.disclosure,
    '',
    '## 記錄',
    ...publicNotes.map(
      (item) => `- [${item.title}](${site.url}/notes/${item.slug}/): ${noteSummary(item)}`
    ),
    '',
    '## 我的 AI 實戰守則',
    ...t.rules.items.map((r) => `- ${r.name}：${r.body}`),
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
