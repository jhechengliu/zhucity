import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/coming-soon-page";

export const metadata: Metadata = {
  title: "工程實績",
  description: "竹城水電工程有限公司工程實績頁面即將上線。",
};

export default function ProductPage() {
  return <ComingSoonPage title="工程實績即將上線" />;
}
