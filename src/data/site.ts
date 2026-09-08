/**
 * 全站設定與外部連結。
 * 之後要加英文版時，文字內容集中在 src/i18n/，這裡只放與語言無關的資料。
 */

export const site = {
  domain: 'hankchi.com',
  url: 'https://hankchi.com',
  brand: 'Hank Chi',
  studio: 'Workfolk Studio',
  /** 目前狀態標語，會顯示在 Hero 與聯絡區。 */
  openToWork: true,
};

/** 導覽列項目（錨點對應 index.astro 的各區塊 id）。 */
export const nav = [
  { id: 'journey', label: '路徑' },
  { id: 'now', label: '記錄' },
  { id: 'create', label: '創作' },
  { id: 'work', label: '底氣' },
  { id: 'principles', label: '方法' },
  { id: 'about', label: '關於' },
  { id: 'contact', label: '聯絡' },
];

/**
 * 社群 / 專業檔案連結。
 * email 由 Cloudflare Email Routing 轉寄到 Gmail（已設定完成、可收件）。
 */
export const socials = {
  email: 'hello@hankchi.com',
  linkedin: 'https://www.linkedin.com/in/yin-hung-chi-184bb011a',
  github: 'https://github.com/HankChi99',
};

/**
 * 聯絡表單。註冊 https://formspree.io 免費方案後，
 * 把下面的 endpoint 換成你自己的表單網址（形如 https://formspree.io/f/xxxxxxx）。
 */
export const contactForm = {
  endpoint: 'https://formspree.io/f/mdeowjan',
};
