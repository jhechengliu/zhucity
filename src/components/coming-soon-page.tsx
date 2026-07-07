import Link from "next/link";
import { TrackedLink } from "@/components/tracked-link";

type ComingSoonPageProps = {
  title: string;
  eyebrow?: string;
  description?: string;
};

const phoneHref = "tel:+88635424513";
const phoneCtaLabel = "工程諮詢";

export function ComingSoonPage({
  title,
  eyebrow = "竹城水電工程有限公司",
  description = "頁面內容正在整理中。工程諮詢可先來電，或回到首頁查看服務範圍與聯絡資訊。",
}: ComingSoonPageProps) {
  return (
    <main className="flex min-h-screen items-center bg-brand-bg px-5 py-24 text-foreground sm:px-8 lg:px-10">
      <section className="mx-auto w-full max-w-5xl">
        <Link href="/" className="text-base font-semibold text-white">
          竹城水電工程有限公司
        </Link>
        <div className="mt-16 max-w-3xl">
          <p className="mb-4 text-sm font-medium text-brand-accent">{eyebrow}</p>
          <h1 className="text-5xl font-bold leading-tight text-white sm:text-6xl">
            {title}
          </h1>
          <p className="mt-6 text-lg leading-9 text-white/68">{description}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/18 px-6 text-base font-medium text-white transition hover:border-brand-accent hover:text-brand-accent"
            >
              回首頁
            </Link>
            <TrackedLink
              href={phoneHref}
              eventName="phone_click"
              ctaLocation="coming_soon"
              ctaLabel={phoneCtaLabel}
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand-accent px-6 text-base font-semibold text-[#111827] transition hover:bg-[#ffb020]"
            >
              {phoneCtaLabel}
            </TrackedLink>
          </div>
        </div>
      </section>
    </main>
  );
}
