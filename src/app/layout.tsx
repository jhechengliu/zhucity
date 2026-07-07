import type { Metadata } from "next";
import { Noto_Sans_TC, Noto_Serif_TC } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

const notoSansTc = Noto_Sans_TC({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

const notoSerifTc = Noto_Serif_TC({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: "%s | 品牌名稱",
    default: "品牌名稱 | 核心服務描述",
  },
  description:
    "用一句可替換的描述整理品牌核心服務、主要受眾與下一步行動。",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "品牌名稱 | 核心服務描述",
    description:
      "整理品牌核心訊息、內容重點與聯絡入口，讓訪客快速理解下一步。",
    type: "website",
    locale: "zh_TW",
    url: siteUrl,
    siteName: "品牌名稱",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-TW"
      className={`${notoSansTc.variable} ${notoSerifTc.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
      {process.env.NEXT_PUBLIC_GA_ID && (
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
      )}
    </html>
  );
}
