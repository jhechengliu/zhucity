import Image from "next/image";
import Link from "next/link";
import { TrackedLink } from "@/components/tracked-link";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const featureCards = [
  {
    label: "重點一",
    title: "用一句短句承接第一個內容重點。",
    description: "這裡適合放產品、服務、空間或作品的實際描述；沒有內容時可以整段刪除。",
    image: "/images/visual-primary.svg",
    alt: "第一個內容重點的視覺位置",
  },
  {
    label: "重點二",
    title: "需要補充時，再加入第二個重點。",
    description: "避免為了版型湊滿段落；只保留真正能幫助訪客理解的內容。",
    image: "/images/visual-detail.svg",
    alt: "第二個內容重點的視覺位置",
  },
  {
    label: "重點三",
    title: "最後放使用者下一步需要知道的事。",
    description: "可以是流程、到訪方式、服務範圍或聯絡前需要確認的資訊。",
    image: "/images/visual-action.svg",
    alt: "第三個內容重點的視覺位置",
  },
];

const infoCards = [
  {
    label: "位置",
    title: "地址或服務區域",
    detail: "開啟地圖",
    href: "https://maps.google.com/",
    eventName: "map_click" as const,
    ctaLocation: "info_section",
  },
  {
    label: "時間",
    title: "營業時間或服務時段",
    detail: "確認時段",
    href: "mailto:contact@example.com",
    eventName: "contact_click" as const,
    ctaLocation: "info_section",
  },
  {
    label: "電話",
    title: "聯絡電話",
    detail: "直接撥打",
    href: "tel:0200000000",
    eventName: "phone_click" as const,
    ctaLocation: "info_section",
  },
  {
    label: "社群",
    title: "社群或作品連結",
    detail: "前往社群",
    href: "https://www.instagram.com/",
    eventName: "social_click" as const,
    ctaLocation: "info_section",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "品牌名稱",
  url: siteUrl,
  description: "品牌首頁整理核心訊息、內容重點與聯絡入口，協助訪客快速理解下一步。",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="min-h-screen overflow-hidden bg-brand-bg text-foreground">
        <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-brand-bg/72 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
            <Link href="/" className="font-serif text-sm tracking-[0.24em] text-white/90 sm:tracking-[0.36em]">
              品牌名稱
            </Link>
            <div className="flex items-center gap-3">
              <TrackedLink
                href="mailto:contact@example.com"
                eventName="contact_click"
                ctaLocation="header"
                ctaLabel="聯絡我們"
                className="hidden rounded-full border border-white/12 px-4 py-2 text-xs tracking-[0.12em] text-brand-muted transition hover:border-brand-accent hover:text-white sm:inline-flex sm:tracking-[0.18em]"
              >
                聯絡
              </TrackedLink>
              <details className="group relative">
                <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full border border-white/12 text-white/80 transition hover:border-brand-accent hover:text-white [&::-webkit-details-marker]:hidden">
                  <span className="sr-only">開啟網站選單</span>
                  <span className="flex flex-col gap-1.5" aria-hidden="true">
                    <span className="h-px w-4 bg-current transition group-open:translate-y-[7px] group-open:rotate-45" />
                    <span className="h-px w-4 bg-current transition group-open:opacity-0" />
                    <span className="h-px w-4 bg-current transition group-open:-translate-y-[7px] group-open:-rotate-45" />
                  </span>
                </summary>
                <nav className="absolute right-0 mt-3 w-64 border border-white/10 bg-[#141210]/95 p-3 shadow-[0_24px_80px_rgba(0,0,0,0.42)] backdrop-blur-xl">
                  <Link href="/" className="block px-4 py-3 text-sm tracking-[0.12em] text-white/76 transition hover:bg-white/[0.06] hover:text-white">
                    首頁
                  </Link>
                  <a href="#mood" className="block px-4 py-3 text-sm tracking-[0.12em] text-white/76 transition hover:bg-white/[0.06] hover:text-white">
                    內容
                  </a>
                  <a href="#details" className="block px-4 py-3 text-sm tracking-[0.12em] text-white/76 transition hover:bg-white/[0.06] hover:text-white">
                    重點
                  </a>
                  <a href="#info" className="block px-4 py-3 text-sm tracking-[0.12em] text-white/76 transition hover:bg-white/[0.06] hover:text-white">
                    聯絡資訊
                  </a>
                </nav>
              </details>
            </div>
          </div>
        </header>

        <section className="ambient-grid relative flex min-h-[100svh] items-center px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
          <div className="relative z-20 mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[1fr_0.86fr] lg:items-end">
            <div className="max-w-3xl pt-20 lg:pt-0">
              <p className="mb-6 text-xs uppercase tracking-[0.26em] text-brand-accent sm:mb-7 sm:tracking-[0.42em]">
                PRIMARY MESSAGE
              </p>
              <h1 className="font-serif text-[clamp(3.25rem,9vw,7.8rem)] font-semibold leading-[0.98] tracking-[0.03em] text-white sm:tracking-[0.08em]">
                品牌名稱
                <span className="block text-brand-muted">核心服務描述</span>
              </h1>
              <p className="mt-7 max-w-2xl text-base font-light leading-8 tracking-[0.03em] text-white/72 sm:mt-8 sm:text-xl sm:leading-10 sm:tracking-[0.08em]">
                用一到兩句自然的文字說明品牌提供什麼、適合誰，以及訪客接下來可以做什麼。
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <TrackedLink
                  href="mailto:contact@example.com"
                  eventName="contact_click"
                  ctaLocation="hero"
                  ctaLabel="主要行動"
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand-accent px-7 text-sm font-medium tracking-[0.14em] text-[#1b120b] transition hover:-translate-y-0.5 hover:bg-[#efa24d] sm:tracking-[0.2em]"
                >
                  主要行動
                </TrackedLink>
                <a
                  href="#info"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/14 px-7 text-sm tracking-[0.12em] text-white/76 transition hover:border-brand-accent hover:text-white sm:tracking-[0.18em]"
                >
                  查看資訊
                </a>
              </div>
            </div>

            <div className="image-frame relative overflow-hidden rounded-[2rem] p-3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.45rem] bg-brand-surface">
                <Image
                  src="/images/visual-primary.svg"
                  alt="首頁主視覺位置"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/72 via-transparent to-white/5" />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <p className="text-xs uppercase tracking-[0.22em] text-brand-accent sm:tracking-[0.32em]">VISUAL NOTE</p>
                  <p className="mt-3 max-w-sm font-serif text-2xl leading-9 text-white">
                    放置能代表品牌的現場、產品、作品或服務畫面。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="mood" aria-label="品牌內容節奏" className="relative bg-brand-surface px-5 py-16 text-center sm:px-8 sm:py-24 lg:px-12 lg:py-32">
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-brand-bg to-transparent" />
          <div className="relative mx-auto max-w-4xl">
            <p className="font-serif text-3xl leading-[1.55] tracking-[0.04em] text-white sm:text-4xl sm:tracking-[0.12em] lg:text-5xl">
              這裡放一段能獨立成立的核心句，
              <br />
              不需要為了區塊命名而多寫標題。
            </p>
            <p className="mx-auto mt-8 max-w-2xl text-base font-light leading-8 tracking-[0.03em] text-white/58 sm:tracking-[0.08em]">
              如果這段沒有真實內容，可以刪除；如果保留，請讓它直接服務品牌、產品或訪客需求。
            </p>
          </div>
        </section>

        <section id="details" aria-label="品牌內容重點" className="bg-[#1b1713] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 max-w-2xl border-l border-brand-accent/50 pl-5 sm:mb-20">
              <p className="font-serif text-3xl leading-[1.35] tracking-[0.04em] text-white sm:text-4xl sm:tracking-[0.12em]">
                內容區塊可以用段落或卡片承接；只有真的需要導覽時才使用標題。
              </p>
            </div>
            <div className="grid gap-8 lg:grid-cols-3">
              {featureCards.map((card, index) => (
                <article key={card.title} className={index === 1 ? "lg:mt-12" : index === 2 ? "lg:mt-24" : ""}>
                  <div className="image-frame relative overflow-hidden rounded-[1.5rem] p-3">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[1.05rem] bg-brand-surface-deep">
                      <Image
                        src={card.image}
                        alt={card.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 31vw"
                        className="object-cover transition duration-700 hover:scale-105"
                      />
                    </div>
                  </div>
                  <p className="mt-6 text-xs uppercase tracking-[0.22em] text-brand-accent sm:mt-7 sm:tracking-[0.34em]">{card.label}</p>
                  <p className="mt-4 font-serif text-2xl leading-9 tracking-[0.04em] text-white sm:tracking-[0.12em]">{card.title}</p>
                  <p className="mt-4 text-sm font-light leading-8 tracking-[0.03em] text-white/58 sm:tracking-[0.08em]">
                    {card.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="info" aria-label="品牌聯絡資訊" className="bg-brand-surface-deep px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1fr] lg:items-end">
            <div>
              <p className="font-serif text-4xl leading-tight tracking-[0.04em] text-white sm:text-5xl sm:tracking-[0.12em]">
                聯絡與行動入口。
              </p>
              <p className="mt-6 max-w-md text-base font-light leading-8 tracking-[0.03em] text-white/58 sm:tracking-[0.08em]">
                把訪客最後需要確認的資訊集中在這裡，並確保每個連結都能實際前往對應目的地。
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
              {infoCards.map((card) => (
                <TrackedLink
                  key={card.label}
                  href={card.href}
                  eventName={card.eventName}
                  ctaLocation={card.ctaLocation}
                  ctaLabel={card.detail}
                  target={card.href.startsWith("http") ? "_blank" : undefined}
                  rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex items-end justify-between gap-4 border border-white/10 bg-white/[0.03] p-5 transition hover:border-brand-accent hover:bg-white/[0.06] sm:block sm:p-6"
                >
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-brand-accent sm:tracking-[0.3em]">{card.label}</p>
                    <p className="mt-3 text-base leading-7 text-white sm:mt-4 sm:text-lg sm:leading-8">{card.title}</p>
                  </div>
                  <p className="shrink-0 text-right text-xs tracking-[0.12em] text-brand-muted transition group-hover:text-brand-accent sm:mt-4 sm:text-left">
                    {card.detail} ↗
                  </p>
                </TrackedLink>
              ))}
            </div>
          </div>
        </section>

        <footer className="border-t border-white/10 bg-[#0c0a09] px-5 pb-28 pt-10 sm:px-8 md:pb-10 lg:px-12">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-serif text-xl tracking-[0.18em] text-white sm:tracking-[0.3em]">品牌名稱</p>
              <p className="mt-2 text-xs tracking-[0.08em] text-white/38 sm:tracking-[0.18em]">
                © {new Date().getFullYear()} Project Name. All rights reserved.
              </p>
            </div>
            <TrackedLink
              href="mailto:contact@example.com"
              eventName="contact_click"
              ctaLocation="footer"
              ctaLabel="聯絡我們"
              className="inline-flex w-fit rounded-full border border-brand-accent/50 px-5 py-3 text-sm tracking-[0.12em] text-brand-accent transition hover:bg-brand-accent hover:text-[#1b120b] sm:tracking-[0.18em]"
            >
              聯絡我們
            </TrackedLink>
          </div>
        </footer>

        <div className="fixed inset-x-4 bottom-4 z-50 md:hidden">
          <TrackedLink
            href="mailto:contact@example.com"
            eventName="contact_click"
            ctaLocation="mobile_sticky"
            ctaLabel="主要行動"
            className="flex min-h-14 items-center justify-center rounded-full border border-brand-accent/40 bg-brand-accent px-6 text-sm font-medium tracking-[0.14em] text-[#1b120b] shadow-[0_18px_48px_rgba(0,0,0,0.42)] backdrop-blur-md"
          >
            主要行動
          </TrackedLink>
        </div>
      </main>
    </>
  );
}
