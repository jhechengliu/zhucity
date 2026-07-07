import type { Metadata } from "next";
import { notFound } from "next/navigation";
import siteData from "../../../docs/source-crawl/official-site-data.json";
import { ComingSoonPage } from "@/components/coming-soon-page";

type RouteParams = {
  params: Promise<{
    slug: string;
  }>;
};

type ProductRoute = {
  page: string;
  title: string;
};

function stripHtml(page: string) {
  return page.replace(/\.html$/, "");
}

const detailRoutes = [
  ...siteData.products.map((product: ProductRoute) => ({
    slug: stripHtml(product.page),
    title: product.title,
    eyebrow: "工程實績",
  })),
  ...[
    {
      page: "news-detail-1011865.html",
      title: "手機即拍即上，網站資訊一手掌握！",
    },
  ].map((news) => ({
    slug: stripHtml(news.page),
    title: news.title,
    eyebrow: "水電知識家",
  })),
];

export function generateStaticParams() {
  return detailRoutes.map((route) => ({
    slug: route.slug,
  }));
}

export async function generateMetadata({ params }: RouteParams): Promise<Metadata> {
  const { slug } = await params;
  const route = detailRoutes.find((item) => item.slug === slug);

  if (!route) {
    return {};
  }

  return {
    title: route.title,
    description: `${route.title}頁面即將上線。`,
  };
}

export default async function LegacyDetailPage({ params }: RouteParams) {
  const { slug } = await params;
  const route = detailRoutes.find((item) => item.slug === slug);

  if (!route) {
    notFound();
  }

  return (
    <ComingSoonPage
      title={`${route.title}即將上線`}
      eyebrow={route.eyebrow}
      description="此頁內容正在整理中。工程諮詢可先來電，或回到首頁查看服務範圍與聯絡資訊。"
    />
  );
}
