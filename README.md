# Next.js SSG + SEO Boilerplate 🚀

這是一個經過深度客製化的 Next.js (App Router) 底層樣板專案。專為「高效率接案」、「極致 SEO 表現」與「靜態主機部署」而生。

當您需要撰寫單純靠靜態 HTML 運作（如企業官網、服務介紹頁等），同時又想兼顧開發效率與 Google 搜尋排名的專案時，這便是您的起手式。

---

## 🔥 內建核心特色

1. **強制靜態匯出 (Pure SSG)**
   - 已於 `next.config.ts` 配置 `output: "export"`。任何會把系統轉化為動態 SSR 的錯誤語法都會在編譯期被抓出，確保最終產物為絕對乾淨的靜態檔。
   
2. **自動化網站地圖 (SEO Sitemap)**
   - 整合 `next-sitemap` 套件，並綁定在 npm 的 postbuild 流程中。只要執行建置，就會全自動分析所有路徑並產出給搜尋引擎的 `sitemap.xml` 與 `robots.txt`。

3. **預先完備的根目錄配置 (Root Layout)**
   - 修正為 `lang="zh-TW"`。
   - 預設好符合標準的 `metadataBase` 與 `OpenGraph` Schema，支援標題變數 `%s` 模板，讓所有子頁面自動附上品牌後綴。

4. **內建 AI 工程師防呆守則 (`.cursorrules`)**
   - 根目錄已置入專屬的 AI Prompt 規則。未來使用 AI 編輯器輔助開發時，AI 將自動遵守：只寫 SSG 相容代碼、維持唯一 `<h1>` 與結構化資料 (JSON-LD)、且不為了版型硬塞標題或空泛文案。

5. **自動化 CI/CD 發布程序**
   - 已配置 `.github/workflows/deploy.yml`。一旦與 GitHub 綁定，您只需按下一鍵，伺服器就會代打 `npm run build` 並透過安全高效率的 SSH Rsync 動態同步修改的檔案至 SiteGround (或其他主機)。

6. **Mobile-first 美術基本盤**
   - 首頁已預先整理為 `hero + flexible content blocks + contact/action area + footer` 結構，適合餐飲、工作室與服務型品牌快速起案。
   - 預設採深色品牌視覺、暖色 CTA、sticky header、漢堡選單、可抽換 SVG 視覺圖卡與手機固定 CTA，讓新專案複製後可先有完整的 landing page 節奏。
   - 內容區塊不強制使用 eyebrow / 大標 / 說明文三件套；只有當區塊真的需要被命名或導覽時才補 heading。
   - 首頁文案刻意維持 wireframe 角色文字，不提供具體假品牌、假地址或假故事，避免新案被示範內容牽著走。
   - 設計優先順序為 mobile view，再展開到 laptop view；手機端字距、section spacing 與資訊卡片已做過行動裝置優化。

7. **可選用的 GSAP 動畫系統**
   - 內建 `@/components/motion`，提供 `HeroMotion`、`PageIntroMotion`、`PanelGroupMotion`、`RowListMotion`、`MediaMotion` 等小型 client-only motion wrappers。
   - 使用 wrapper 元件搭配 `data-motion-*` 標籤即可替 section、卡片、列表與媒體區塊加上進場動畫，同時保留頁面預設為 Server Components。
   - 預設遵守 `prefers-reduced-motion`，不影響純靜態輸出。詳細用法見 [`docs/MOTION.md`](docs/MOTION.md)。

---

## ✍️ 文案與標題原則

這份樣板採用「必要才標題」策略：每頁保留一個清楚的 `<h1>`，但其他區塊不預設一定要有大標題。boilerplate starter 會維持低干擾 wireframe 文字；正式專案則要換成真實品牌內容。

撰寫新案內容時請遵守：

1. 不要為了填滿版型而補 eyebrow / 大標 / 副標。
2. 圖像、地址、時間、電話、社群等資訊可以用 `<p>`、`<dl>`、`article` 或 `aria-label` 表達，不必硬做成 `<h2>`。
3. 客戶或正式專案的可見文案要像品牌對訪客說話，不要留下 wireframe 指示、內部註記或版型說明。
4. 避免公式化 AI 語氣，例如「打造...體驗」、「不只是...更是...」、「讓每一位都能...」。
5. 上線前搜尋公開頁面、metadata、alt 與 JSON-LD，確認沒有留下 wireframe 文字、內部註記或死連結。

---

## 📊 啟用 GA4 追蹤與事件

### 基礎安裝

1. 到 Google Analytics 建立 GA4 Property。
2. 建立 Web data stream，取得 Measurement ID，例如 `G-XXXXXXXXXX`。
3. 將根目錄下的 `.env.example` 複製一份並重新命名為 `.env.local`。
4. 填入：
   ```env
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ```
5. 重新 build / deploy。靜態網站會在 build 時把 GA ID 寫進 `/out`。

系統會自動在 RootLayout 套用 `@next/third-parties/google` 的追蹤模組，沒有設定 `NEXT_PUBLIC_GA_ID` 時不會載入 GA4。

### Demo 網址與正式網域

建立 data stream 時可以先填 demo 網址，例如 `https://example.com/demo`。正式上線後再到 GA4 後台把 stream URL 改成正式網域即可。真正決定資料進哪個 GA4 Property 的是 Measurement ID；若 demo 與正式站同時使用同一個 ID，流量會混在一起。

### 內建 CTA 事件

模板提供 `TrackedLink` 與 `trackEvent()`，讓主要 CTA 可以送出 GA4 事件。預設事件命名：

| 事件 | 用途 |
|---|---|
| `phone_click` | 電話點擊 |
| `line_click` | LINE 點擊 |
| `map_click` | 地圖 / 導航點擊 |
| `contact_click` | Email / 表單 / 預約諮詢 |
| `social_click` | 社群外連 |

每個事件會帶：

| 參數 | 用途 |
|---|---|
| `cta_location` | CTA 所在區塊，例如 `hero`、`info_section`、`mobile_sticky` |
| `cta_label` | CTA 顯示文字或用途 |
| `link_url` | 點擊目標網址 |

使用範例：

```tsx
<TrackedLink
  href="tel:0212345678"
  eventName="phone_click"
  ctaLocation="hero"
  ctaLabel="立即來電"
>
  立即來電
</TrackedLink>
```

上線後驗收流程：

1. 部署新版網站。
2. 開正式站，點擊電話、地圖、聯絡等 CTA。
3. 到 GA4 `Reports > Realtime`。
4. 確認 `Event count by Event name` 出現對應事件。
5. 到 `Admin > Data display > Events`，把重要事件標成 key event。

---

## 🛠️ 開發與建置

安裝依賴：
```bash
npm install
```

啟動本地端開發伺服器 (`http://localhost:3000`)：
```bash
npm run dev
```

編譯生產版本 (產出的所有靜態網頁與 sitemap 會集中於 `/out` 目錄)：
```bash
npm run build
```

---

## 📋 新專案複製流程 (接案起手式)

如果您要使用這份樣板開啟新專案，請先確認新專案會是「自己的 git repo」，不要直接把它放進另一個已存在的 repo 裡當普通子資料夾，否則 `git status`、`git diff`、commit 邊界都會混在一起。

### 建議流程

1. **複製到獨立位置**：將此 `nextjs-ssg-boilerplate` 資料夾複製到新的專案路徑，並改名成新專案名稱 (例如 `client-project`)。
2. **確認舊 `.git` 不會被沿用**：
   - 如果複製工具有把隱藏檔一起帶過去，請刪除新資料夾內的 `.git`。
   - 如果複製工具本來就不會帶 `.git`，這一步可以略過。
3. **初始化新 repo**：
   ```bash
   cd ./client-project
   git init -b main
   git rev-parse --show-toplevel
   ```
4. **確認 repo 邊界正確**：上一個指令輸出的路徑，應該就是 `client-project` 本身；如果顯示的是更上層資料夾，代表你現在仍在別的 repo 裡，請先移出或重新初始化。
5. **建立首個 commit 並接上 remote**：
   ```bash
   git add .
   git commit -m "Initial commit based on SEO Boilerplate"
   # 替換為您的新 Repo 網址
   git remote add origin https://github.com/您的帳號/您的新專案.git
   git push -u origin main
   ```
6. **重新綁定自動部署祕鑰**：在 GitHub 後台的 `Secrets and variables` 設定新的主機連線密碼，即可全自動發布。

### 不建議的做法

1. 把新專案直接放進另一個已存在的 git repo 裡，卻不建立自己的 `.git`。
2. 沒有執行 `git rev-parse --show-toplevel` 就直接開始開發。
3. 用同一個 workspace repo 同時追蹤多個客戶站點，卻期待它們能像獨立 repo 一樣工作。

---

## 🧭 建議 Workflow

如果您目前只想做本地管理，不打算立刻接 GitHub remote，完全可以。重點不是一定要有 remote，而是每個專案都要有自己的 git 邊界與 commit 歷史。

### 本地管理版 workflow

1. 從 `nextjs-ssg-boilerplate` 複製出新專案資料夾。
2. 進入新專案後，先確認或重建自己的 `.git`：
   ```bash
   git init -b main
   git rev-parse --show-toplevel
   ```
3. 修改專案名稱、README、`NEXT_PUBLIC_SITE_URL`、品牌文案與素材。
4. 開始實作前先確認部署環境：預計網域、是否為子目錄部署、主機類型、GitHub Actions 是否啟用、正式 `NEXT_PUBLIC_SITE_URL` 與遠端部署目標路徑。
5. 完成一個可運作版本後，先在本地 commit：
   ```bash
   git add .
   git commit -m "feat: initialize client site"
   ```
6. 後續每次做完一批可說明的變更，再補一個本地 commit。
7. 若未來要上 GitHub，再補 remote 即可，不需要重做 repo。

### 開案前部署環境確認

1. `NEXT_PUBLIC_SITE_URL`：正式網址是根網域、子網域，還是子目錄。
2. 靜態部署目標：SiteGround `~/public_html/`、子資料夾，或其他 static hosting。
3. GitHub Actions：本案是否要啟用自動部署，還是只保留手動 `workflow_dispatch`。
4. 主機連線資訊：`SSH_HOST`、`SSH_USER`、`SSH_PRIVATE_KEY` 與部署 port 是否已準備好。
5. Sitemap 輸出：正式網址確認後再 build，避免 sitemap 保持 `http://localhost:3000`。

### 建議資料夾策略

1. `Website/` 可以保留成普通 workspace 資料夾，不一定要是 git repo。
2. 每個客戶站點各自擁有自己的 `.git`。
3. template `nextjs-ssg-boilerplate/` 也維持自己的 `.git`，專門演進開案底板。

### 日常檢查習慣

開始工作前，先跑一次：

```bash
git rev-parse --show-toplevel
git status --short
```

如果第一個指令顯示的不是目前專案資料夾，就先不要動手改檔或 commit。
