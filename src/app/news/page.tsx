import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/coming-soon-page";

export const metadata: Metadata = {
  title: "水電知識家",
  description: "竹城水電工程有限公司水電知識家頁面即將上線。",
};

export default function NewsPage() {
  return <ComingSoonPage title="水電知識家即將上線" />;
}
