import { t } from '../i18n';

/** 對外公開的記錄（hidden: true 的不出現在網站、RSS、llms.txt）。 */
export const publicNotes = t.now.items.filter(
  (item) => !('hidden' in item && item.hidden)
);

/** 從 tag 裡的「2026.12」推出日期（每月 1 號），抓不到就回 null。 */
export function noteDate(tag: string): Date | null {
  const m = tag.match(/(\d{4})\.(\d{2})/);
  return m ? new Date(Date.UTC(+m[1], +m[2] - 1, 1)) : null;
}

export function noteSummary(item: (typeof publicNotes)[number]): string {
  return 'story' in item && item.story ? item.story : '';
}
