import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/coming-soon-page";

export const metadata: Metadata = {
  title: "聯絡我們",
  description: "竹城水電工程有限公司聯絡我們頁面即將上線。",
};

export default function ContactPage() {
  return <ComingSoonPage title="聯絡我們即將上線" />;
}
