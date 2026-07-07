import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const htmlDir = path.join(root, "docs/source-crawl/official-site-html");
const assetDir = path.join(root, "docs/source-crawl/official-site-assets");
const sourceBase = "https://www.zhucity.com.tw";

const decodeEntities = (value = "") =>
  value
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

const stripTags = (html = "") =>
  decodeEntities(
    html
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/p>/gi, "\n")
      .replace(/<\/li>/gi, "\n")
      .replace(/<script[\s\S]*?<\/script>/gi, "")
      .replace(/<style[\s\S]*?<\/style>/gi, "")
      .replace(/<[^>]+>/g, "")
      .replace(/\r/g, "")
      .replace(/[ \t]+\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim(),
  );

const attr = (html, name) => {
  const match = html.match(new RegExp(`${name}=["']([^"']*)["']`, "i"));
  return match ? decodeEntities(match[1]).trim() : "";
};

const firstMatch = (html, regex) => {
  const match = html.match(regex);
  return match ? decodeEntities(match[1]).trim() : "";
};

const firstTag = (html, regex) => {
  const match = html.match(regex);
  return match ? match[0] : "";
};

const normalizeUrl = (src) => {
  if (!src) return "";
  const clean = decodeEntities(src).replace(/\?.*$/, "");
  if (/^https?:\/\//i.test(clean)) return clean;
  const normalized = clean.replace(/^(\.\.\/)+/, "/");
  return `${sourceBase}${normalized.startsWith("/") ? "" : "/"}${normalized}`;
};

const filenameExt = (url) => {
  const clean = url.replace(/\?.*$/, "");
  const ext = path.extname(clean).toLowerCase();
  return ext || ".jpg";
};

const slugCategory = (title, sourcePath = "") => {
  const text = `${title} ${sourcePath}`;
  if (/消防|排煙|避難|受信|泡沫|出水口/i.test(text)) return "fire-safety";
  if (/冷氣|空調|冷凍|冰水|冷卻|壓縮機|水塔/i.test(text)) return "hvac";
  if (/衛浴|衛生|給水|排水|污|水錶|化糞|管路|配管|水井|FRP/i.test(text)) {
    return "plumbing";
  }
  if (/配電|電錶|高低壓|變電|ATS|動力|接地|避雷|照明|發電/i.test(text)) {
    return "electrical";
  }
  if (/知識|QR|Reader|下載|news|nyp|14711/i.test(text)) return "knowledge";
  if (/contact|側邊|map|557941/i.test(text)) return "contact";
  if (/banner|og_cover|favicon|system|關於|5577|5578/i.test(text)) return "brand-about";
  return "engineering";
};

const categoryLabel = {
  electrical: "高低壓/電氣/照明工程",
  hvac: "冷凍空調工程",
  plumbing: "給排水/衛浴工程",
  "fire-safety": "消防/排煙/避難設備",
  engineering: "一般工程實績",
  "brand-about": "品牌/關於頁面",
  contact: "聯絡/側欄",
  knowledge: "水電知識家",
};

const readHtml = (file) => fs.readFileSync(path.join(htmlDir, file), "utf8");

const pages = ["about-us.html", "product.html", "news.html", "contact-us.html"];
const pageData = pages.map((file) => {
  const html = readHtml(file);
  const main = firstMatch(html, /<div id="main-content"[\s\S]*?>([\s\S]*?)<div class="main-bottom">/i);
  return {
    file,
    url: `${sourceBase}/${file}`,
    title: stripTags(firstMatch(html, /<title>([\s\S]*?)<\/title>/i)),
    h1: stripTags(firstMatch(html, /<h1><span>([\s\S]*?)<\/span><\/h1>/i)),
    description: attr(firstTag(html, /<meta name="description"[^>]*>/i), "content"),
    originalText: stripTags(main),
  };
});

const productListHtml = readHtml("product.html");
const productItems = [];
const productItemRegex =
  /<a title="([^"]*)" href="(product-detail-[^"]+\.html)">[\s\S]*?<img([^>]*)\/>[\s\S]*?<h3>([\s\S]*?)<\/h3>/gi;
let itemMatch;
while ((itemMatch = productItemRegex.exec(productListHtml))) {
  const title = decodeEntities(itemMatch[1]).trim();
  const page = itemMatch[2];
  const imgTag = itemMatch[3];
  productItems.push({
    page,
    url: `${sourceBase}/${page}`,
    title,
    imageId: attr(imgTag, "id"),
    thumbnailUrl: normalizeUrl(attr(imgTag, "src")),
  });
}

for (const product of productItems) {
  const html = readHtml(product.page);
  const productName = stripTags(firstMatch(html, /id="productName"[^>]*>([\s\S]*?)<\/div>/i));
  const h1 = stripTags(firstMatch(html, /<h1><span>([\s\S]*?)<\/span><\/h1>/i));
  const bigTag = firstTag(html, /<img[^>]*class="photoBig"[^>]*>/i);
  const lightbox = firstTag(html, /<a[^>]*class="lightbox"[^>]*>/i);
  product.title = productName || h1 || product.title;
  product.bigUrl = normalizeUrl(attr(bigTag, "src"));
  product.originalUrl = normalizeUrl(attr(lightbox, "href")) || product.bigUrl || product.thumbnailUrl;
  product.category = slugCategory(product.title, product.originalUrl);
}

const baseImages = [];
for (const file of pages.concat(["news-detail-1011865.html"])) {
  const html = readHtml(file);
  const imageRegex = /<img([^>]*)>/gi;
  let match;
  while ((match = imageRegex.exec(html))) {
    const tag = match[1];
    const src = attr(tag, "src");
    if (!src || /loading\.gif|cdnjs|google|line-scdn/i.test(src)) continue;
    const url = normalizeUrl(src);
    const alt = attr(tag, "alt") || attr(tag, "title") || "";
    if (/photosmall-25268/i.test(url)) continue;
    baseImages.push({
      page: file,
      sourceUrl: url,
      title: alt || file,
      category: slugCategory(`${alt} ${file}`, url),
    });
  }
}

const assetMap = new Map();
const addAsset = ({ sourceUrl, title, category, role, page }) => {
  const key = sourceUrl.replace(/\?.*$/, "");
  if (!key || assetMap.has(key)) return;
  const sequence = String(assetMap.size + 1).padStart(3, "0");
  const ext = filenameExt(sourceUrl);
  const fileName = `${sequence}-${category}-${title
    .replace(/[\\/:*?"<>|]/g, "")
    .replace(/\s+/g, "-")
    .slice(0, 48) || "asset"}${ext}`;
  assetMap.set(key, {
    id: sequence,
    category,
    categoryLabel: categoryLabel[category] || category,
    role,
    title,
    sourcePage: page,
    sourceUrl,
    localPath: `docs/source-crawl/official-site-assets/${fileName}`,
    fileName,
  });
};

addAsset({
  sourceUrl: `${sourceBase}/templates/images/og_cover_ndc.png`,
  title: "og_cover_ndc",
  category: "brand-about",
  role: "Open Graph / site logo fallback",
  page: "about-us.html",
});

for (const image of baseImages) {
  addAsset({
    sourceUrl: image.sourceUrl,
    title: image.title,
    category: image.category,
    role: image.page.includes("news") ? "文章插圖" : "頁面圖片",
    page: image.page,
  });
}

for (const product of productItems) {
  addAsset({
    sourceUrl: product.originalUrl,
    title: product.title,
    category: product.category,
    role: "工程實績主圖",
    page: product.page,
  });
}

const assets = [...assetMap.values()];
const downloads = assets.map((asset) => `${asset.sourceUrl}\t${asset.localPath}`).join("\n") + "\n";
fs.writeFileSync(path.join(root, "docs/source-crawl/asset-downloads.tsv"), downloads);
fs.writeFileSync(
  path.join(root, "docs/source-crawl/official-site-data.json"),
  JSON.stringify({ crawledAt: new Date().toISOString(), pages: pageData, products: productItems, assets }, null, 2),
);

const escapeMd = (value = "") => value.replace(/\|/g, "\\|");
const md = [];
md.push("# 竹城水電舊站內容盤點");
md.push("");
md.push(`來源網站：${sourceBase}/`);
md.push(`抓取日期：${new Date().toISOString().slice(0, 10)}`);
md.push("");
md.push("## 使用說明");
md.push("");
md.push("- 本文件保留舊站原文，供後續 revamp website 內文、SEO、服務分類與圖片選用參考。");
md.push("- 「原話」區塊盡量維持舊站文字，不直接當成新站完成文案；正式上線前仍需確認電話、地址、資格與服務範圍。");
md.push("- 圖片已依 `001-類別-標題.ext` 保存於 `docs/source-crawl/official-site-assets/`。");
md.push("");
md.push("## 已抓取頁面");
md.push("");
md.push("| 頁面 | URL | 備註 |");
md.push("| --- | --- | --- |");
for (const page of pageData) {
  md.push(`| ${escapeMd(page.h1 || page.file)} | ${page.url} | ${escapeMd(page.description)} |`);
}
md.push(`| 工程實績明細 | ${sourceBase}/product.html | 共 ${productItems.length} 筆 |`);
md.push(`| 水電知識家明細 | ${sourceBase}/news-detail-1011865.html | 1 筆 |`);
md.push("");
md.push("## 店家原話");
md.push("");
for (const page of pageData) {
  md.push(`### ${page.h1 || page.file}`);
  md.push("");
  md.push(`來源：${page.url}`);
  md.push("");
  md.push("```text");
  md.push(page.originalText);
  md.push("```");
  md.push("");
}
md.push("### 水電知識家文章");
md.push("");
const newsDetail = readHtml("news-detail-1011865.html");
const newsTitle = stripTags(firstMatch(newsDetail, /id="newsTitle"[^>]*>([\s\S]*?)<\/div>/i));
const newsDate = stripTags(firstMatch(newsDetail, /<span class="date">([\s\S]*?)<\/span>/i));
const newsContent = stripTags(firstMatch(newsDetail, /id="newsContent"[^>]*>([\s\S]*?)<\/div><\/div><div class="back">/i));
md.push(`來源：${sourceBase}/news-detail-1011865.html`);
md.push(`日期：${newsDate}`);
md.push("");
md.push("```text");
md.push(`${newsTitle}\n\n${newsContent}`);
md.push("```");
md.push("");
md.push("## 確認到的商家資訊");
md.push("");
md.push("| 欄位 | 舊站原文/資料 | 狀態 | 來源 |");
md.push("| --- | --- | --- | --- |");
md.push("| 公司名稱 | 竹城水電工程有限公司 | 官網第一方 | 關於我們、聯絡我們、JSON-LD |");
md.push("| 標題稱呼 | 竹城水電冷氣空調工程有限公司 | 官網第一方，但名稱需確認是否為正式對外名稱 | 關於我們原文 |");
md.push("| 官網 title | 竹城水電冷氣空調工程公司／經濟部合格甲級水電冷凍空調承裝業，新竹桃園苗栗地區專業水電工程公司，電話：(03)542-4513 - 竹城水電工程有限公司 | 官網第一方 | 所有頁面 title |");
md.push("| 電話 | (03)542-4513、0910-141556、0938-141363 | 官網第一方；頁尾另寫 5424513 | 關於我們、聯絡我們、頁尾 |");
md.push("| 傳真 | (03)542-4970 | 官網第一方 | 聯絡我們 |");
md.push("| Email | tel.t424513@msa.hinet.net | 官網第一方 | 聯絡我們、頁尾 |");
md.push("| 地址 | 新竹市光華二街93-6號1樓 / 新竹市光華二街93號之6 | 官網第一方；格式兩種需統一 | 聯絡我們、頁尾、JSON-LD |");
md.push("| 服務區域 | 新竹桃園苗栗地區 | 官網第一方 | title |");
md.push("| 資格/定位 | 經濟部合格的甲級水電冷凍空調承裝業 | 官網第一方；正式上線前建議查證證照文字 | 關於我們、meta description |");
md.push("");
md.push("## 舊站服務項目原話");
md.push("");
md.push("```text");
md.push("1.高低壓電氣輸配工程、弱電工程。\n2.衛浴設備、衛生設備的給水排水、配設工程。\n3.水錶、電錶受理申請、照明設計。\n4.冷氣空調、消防工程網路通信監控系統配置工程。\n5.各廠牌冷氣、中央空調、箱型窗型、分離式。\n6.以上各項業務之經銷、設計、安裝維修、保養、檢測。\n7.避雷針設計安裝。");
md.push("```");
md.push("");
md.push("## 工程實績清單");
md.push("");
md.push("| 序 | 類別 | 舊站標題 | 明細頁 | 原始圖片 |");
md.push("| --- | --- | --- | --- | --- |");
for (const [index, product] of productItems.entries()) {
  md.push(
    `| ${String(index + 1).padStart(3, "0")} | ${categoryLabel[product.category] || product.category} | ${escapeMd(product.title)} | ${product.url} | ${product.originalUrl} |`,
  );
}
md.push("");
md.push("## 圖片資產清單");
md.push("");
md.push("| 編號 | 類別 | 標題/Alt | 本機檔案 | 原始 URL | 來源頁 |");
md.push("| --- | --- | --- | --- | --- | --- |");
for (const asset of assets) {
  md.push(
    `| ${asset.id} | ${asset.categoryLabel} | ${escapeMd(asset.title)} | ${asset.localPath} | ${asset.sourceUrl} | ${asset.sourcePage} |`,
  );
}
md.push("");
md.push("## 建站內容建議");
md.push("");
md.push("- 新站可把服務分成：高低壓電氣/弱電、給排水衛浴、冷凍空調、消防/排煙、通信監控、維修保養檢測、避雷針工程。");
md.push("- 工程實績圖片數量多，建議前台不要全放；可依類別挑選清楚、可辨識、畫面穩定的圖片做案例牆或服務頁佐證。");
md.push("- 舊站「水電知識家」文章是通用 QR code reader 教學，與水電服務關聯低；新站可以不沿用，或改成最新常見問題/保養知識。");
md.push("- 聯絡頁地址有兩種寫法，正式上線前需以業主確認版本為準。");

fs.writeFileSync(path.join(root, "docs/official-site-content-inventory.md"), md.join("\n"));
