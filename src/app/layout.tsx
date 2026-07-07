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
    template: "%s | 竹城水電工程有限公司",
    default: "竹城水電工程有限公司 | 新竹水電空調消防工程",
  },
  description:
    "竹城水電工程有限公司為經濟部合格甲級水電冷凍空調承裝業，承接新竹、桃園、苗栗地區水電、空調、消防、弱電與給排水工程。",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "竹城水電工程有限公司 | 新竹水電空調消防工程",
    description:
      "承接高低壓電氣、給排水、冷凍空調、消防工程、通信監控與維修保養檢測。",
    type: "website",
    locale: "zh_TW",
    url: siteUrl,
    siteName: "竹城水電工程有限公司",
    images: [
      {
        url: "/images/zhucity/hero-mep-room.png",
        width: 1672,
        height: 941,
        alt: "竹城水電機電設備室主視覺",
      },
    ],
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
