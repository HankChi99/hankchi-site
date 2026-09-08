/**
 * i18n 入口。目前只有繁中一種語言。
 * 要加英文時：新增 en.ts，改成 { zh, en }，並依網址或設定回傳對應語系。
 */
import { zh, type Content } from './zh';

export const defaultLang = 'zh' as const;

export const languages = { zh } as const;
export type Lang = keyof typeof languages;

/** 取得指定語系的文案；預設繁中。 */
export function useContent(lang: Lang = defaultLang): Content {
  return languages[lang];
}

export const t = zh;
export type { Content };
