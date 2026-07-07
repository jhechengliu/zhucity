import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/coming-soon-page";

export const metadata: Metadata = {
  title: "關於我們",
  description: "竹城水電工程有限公司關於我們頁面即將上線。",
};

export default function AboutPage() {
  return <ComingSoonPage title="關於我們即將上線" />;
}
