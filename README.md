# hankchi.com

Hank Chi 的個人網站。Astro 7 + Tailwind CSS 4，靜態輸出，部署在 GitHub Pages，網域 `hankchi.com`。

## 本機開發

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 產出到 dist/
npm run preview  # 預覽 build 結果
```

## 專案結構

```
src/
  i18n/zh.ts         ← 所有文案在這裡（改字改這支）
  data/site.ts       ← 連結、導覽、表單 endpoint
  layouts/Layout.astro
  components/         ← Hero / About / CaseStudies / Principles / Now / Contact ...
  pages/index.astro  ← 組裝各區塊
  styles/global.css  ← 設計 token、深淺色
public/CNAME         ← 自訂網域（hankchi.com）
```

加英文版時：複製 `src/i18n/zh.ts` 成 `en.ts`，在 `src/i18n/index.ts` 依語言切換。

## 首次部署（GitHub Pages）

1. 在 GitHub 建一個 repo，名稱 `hankchi-site`（Public）。
2. 在這個資料夾：
   ```bash
   git init
   git add .
   git commit -m "init: portfolio site"
   git branch -M main
   git remote add origin https://github.com/HankChi99/hankchi-site.git
   git push -u origin main
   ```
3. repo → **Settings → Pages → Build and deployment → Source** 選 **GitHub Actions**。
4. push 後 `.github/workflows/deploy.yml` 會自動 build 並部署。

## 綁定網域 hankchi.com

在網域的 DNS（Cloudflare）新增：

| 類型  | 名稱   | 內容                    | Proxy |
| ----- | ------ | ----------------------- | ----- |
| A     | `@`    | `185.199.108.153`       | 關    |
| A     | `@`    | `185.199.109.153`       | 關    |
| A     | `@`    | `185.199.110.153`       | 關    |
| A     | `@`    | `185.199.111.153`       | 關    |
| CNAME | `www`  | `hankchi99.github.io`   | 關    |

> Cloudflare 的橘色雲（Proxy）先關掉，等 GitHub 憑證發好再開。

然後 repo → **Settings → Pages → Custom domain** 填 `hankchi.com` → 勾 **Enforce HTTPS**。
`public/CNAME` 已內含 `hankchi.com`，build 時會一起帶上。

## 網域信箱 hello@hankchi.com（已設定，Cloudflare Email Routing 免費轉寄到 Gmail）

網站對外用 `hello@hankchi.com`。建議在 Cloudflare Email Routing 開 **Catch-all address**，
之後任何 `xxx@hankchi.com` 都會轉到同一個 Gmail。要換對外地址只需改
`src/data/site.ts` 的 `socials.email`。
（要用這個地址「寄信」，再到 Gmail 設定「以其他地址寄信」。）

## 聯絡表單

到 <https://formspree.io> 註冊免費方案，建立表單後把 endpoint
（形如 `https://formspree.io/f/xxxxxxx`）填進 `src/data/site.ts` 的 `contactForm.endpoint`。
填好之前，表單按鈕會停用並顯示 email 備援連結。
