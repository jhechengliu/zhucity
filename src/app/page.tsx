import Image from "next/image";
import Link from "next/link";
import { TrackedLink } from "@/components/tracked-link";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const phoneHref = "tel:+88635424513";
const mobileHref = "tel:+886910141556";
const emailHref = "mailto:tel.t424513@msa.hinet.net";
const mapHref =
  "https://www.google.com/maps/search/?api=1&query=%E6%96%B0%E7%AB%B9%E5%B8%82%E5%85%89%E8%8F%AF%E4%BA%8C%E8%A1%9793-6%E8%99%9F1%E6%A8%93";
const mapEmbedSrc =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3621.2869348604636!2d120.97609489999999!3d24.8198592!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x346835cd806bdc8d%3A0x74ac4b34135b575f!2zMzAw5paw56u55biC5YyX5Y2A5YWJ6I-v5LqM6KGXOTPomZ8!5e0!3m2!1szh-TW!2stw!4v1433925413027";
const phoneCtaLabel = "工程諮詢";

const navItems = [
  { label: "關於我們", href: "/about-us" },
  { label: "工程實績", href: "/product" },
  { label: "水電知識家", href: "/news" },
  { label: "聯絡我們", href: "/contact-us" },
];

const serviceGroups = [
  {
    label: "高低壓電氣",
    title: "輸配電、弱電、照明與電錶申請",
    description:
      "承接工廠、公司、商店、大樓與住家的高低壓電氣工程，包含配電盤、動力配線、接地、避雷針與照明配置。",
    image: "/images/zhucity/electrical-panel.jpg",
    alt: "室內停車場旁的高低壓配電盤設備",
  },
  {
    label: "給排水與衛浴",
    title: "給水、排水、衛生設備與水錶申請",
    description:
      "規劃給排水管線、衛浴設備、水錶配置、化糞池與污排水系統，依照現場條件安排施工與檢測。",
    image: "/images/zhucity/plumbing-pipes.jpg",
    alt: "新建工程樓板鋼筋中的給排水配管",
  },
  {
    label: "冷凍空調",
    title: "冷氣、中央空調、箱型與分離式系統",
    description:
      "提供冷氣空調設計、安裝、維修、保養與檢測，涵蓋中央空調、箱型、窗型與分離式設備。",
    image: "/images/zhucity/hvac-maintenance.jpg",
    alt: "技師在空調箱內更換濾網進行保養",
  },
  {
    label: "消防與通訊監控",
    title: "消防設備、排煙、通信與監控配置",
    description:
      "處理消防配管、設備工程、排煙系統與網路通信監控配置，讓機電系統能配合建築與現場管理需求。",
    image: "/images/zhucity/fire-piping.jpg",
    alt: "地下停車場天花板消防紅色配管",
  },
];

const proofItems = [
  "經濟部合格甲級水電冷凍空調承裝業",
  "新竹、桃園、苗栗地區工程服務",
  "設計、安裝、維修、保養、檢測整合",
];

const projectImages = [
  {
    src: "/images/zhucity/panel-installation.jpg",
    alt: "配電盤吊裝定位施工現場",
    title: "配電盤吊裝定位",
  },
  {
    src: "/images/zhucity/hero-hvac-piping.jpg",
    alt: "室內天花冷氣配管施工現場",
    title: "冷氣配管工程",
  },
  {
    src: "/images/zhucity/fire-piping.jpg",
    alt: "停車場消防配管完成畫面",
    title: "消防配管",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "竹城水電工程有限公司",
  url: siteUrl,
  image: `${siteUrl}/images/zhucity/hero-mep-room.png`,
  telephone: ["+886-3-542-4513", "+886-910-141-556", "+886-938-141-363"],
  email: "tel.t424513@msa.hinet.net",
  address: {
    "@type": "PostalAddress",
    streetAddress: "光華二街93-6號1樓",
    addressLocality: "新竹市",
    addressCountry: "TW",
  },
  areaServed: ["新竹", "桃園", "苗栗"],
  description:
    "竹城水電工程有限公司為經濟部合格甲級水電冷凍空調承裝業，承接水電、冷凍空調、消防、弱電、給排水與維修保養工程。",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="min-h-screen overflow-hidden bg-brand-bg text-foreground">
        <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-brand-bg/82 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
            <Link href="/" className="text-base font-semibold text-white">
              竹城水電工程有限公司
            </Link>
            <nav className="hidden items-center gap-6 md:flex">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-white/68 transition hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <TrackedLink
                href={phoneHref}
                eventName="phone_click"
                ctaLocation="header"
                ctaLabel={phoneCtaLabel}
                className="hidden min-h-10 items-center justify-center rounded-full bg-brand-accent px-4 text-sm font-medium text-[#111827] transition hover:bg-[#ffb020] sm:inline-flex"
              >
                {phoneCtaLabel}
              </TrackedLink>
              <details className="group relative md:hidden">
                <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-white/16 text-white transition hover:border-brand-accent hover:text-brand-accent [&::-webkit-details-marker]:hidden">
                  <span className="sr-only">開啟網站選單</span>
                  <span className="flex flex-col gap-1.5" aria-hidden="true">
                    <span className="h-0.5 w-5 bg-current transition group-open:translate-y-2 group-open:rotate-45" />
                    <span className="h-0.5 w-5 bg-current transition group-open:opacity-0" />
                    <span className="h-0.5 w-5 bg-current transition group-open:-translate-y-2 group-open:-rotate-45" />
                  </span>
                </summary>
                <nav className="absolute right-0 mt-3 w-64 rounded-lg border border-white/10 bg-[#070c13]/96 p-3 shadow-[0_24px_80px_rgba(0,0,0,0.42)] backdrop-blur-xl">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block rounded-md px-4 py-3 text-sm font-medium text-white/76 transition hover:bg-white/[0.06] hover:text-white"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <TrackedLink
                    href={phoneHref}
                    eventName="phone_click"
                    ctaLocation="mobile_menu"
                    ctaLabel={phoneCtaLabel}
                    className="mt-2 flex min-h-11 items-center justify-center rounded-full bg-brand-accent px-4 text-sm font-semibold text-[#111827] transition hover:bg-[#ffb020]"
                  >
                    {phoneCtaLabel}
                  </TrackedLink>
                </nav>
              </details>
            </div>
          </div>
        </header>

        <section className="relative isolate flex min-h-[92svh] items-end overflow-hidden px-5 pb-14 pt-28 sm:px-8 sm:pb-18 lg:px-10">
          <Image
            src="/images/zhucity/hero-mep-room.png"
            alt="機電設備室中的配電盤、消防管線與空調管路"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,12,19,0.96),rgba(7,12,19,0.78)_43%,rgba(7,12,19,0.38)_72%,rgba(7,12,19,0.18))]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_56%,rgba(245,158,11,0.14),transparent_24rem),radial-gradient(circle_at_76%_28%,rgba(37,99,235,0.16),transparent_30rem)]" />
          <div className="hero-light-flow absolute inset-0" aria-hidden="true" />
          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-brand-bg to-transparent" />

          <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[1fr_360px] lg:items-end">
            <div className="max-w-4xl">
              <p className="mb-5 text-sm font-medium text-brand-accent">
                甲級水電冷凍空調承裝業
              </p>
              <h1 className="max-w-4xl text-5xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">
                竹城水電工程有限公司
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-9 text-white/76 sm:text-xl">
                新竹、桃園、苗栗地區水電空調工程夥伴，承接工廠、公司、商店、大樓與住家的高低壓電氣、給排水、冷凍空調、消防與通信監控工程。
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <TrackedLink
                  href={mobileHref}
                  eventName="phone_click"
                  ctaLocation="hero"
                  ctaLabel={phoneCtaLabel}
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand-accent px-6 text-base font-semibold text-[#111827] transition hover:bg-[#ffb020]"
                >
                  {phoneCtaLabel}
                </TrackedLink>
                <TrackedLink
                  href={mapHref}
                  eventName="map_click"
                  ctaLocation="hero"
                  ctaLabel="查看位置"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/24 px-6 text-base font-medium text-white transition hover:border-brand-accent hover:text-brand-accent"
                >
                  查看位置
                </TrackedLink>
              </div>
            </div>

            <div className="grid gap-3 border-l border-white/20 pl-5 text-sm text-white/72">
              <p className="text-white">工程諮詢專線</p>
              <p>(03) 542-4513</p>
              <p>0910-141556 / 0938-141363</p>
              <p>新竹市光華二街93-6號1樓</p>
            </div>
          </div>
        </section>

        <section className="bg-brand-surface px-5 py-14 sm:px-8 lg:px-10">
          <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
            {proofItems.map((item) => (
              <div
                key={item}
                className="border-l-2 border-brand-accent bg-white/[0.04] px-5 py-4 text-base font-medium text-white"
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        <section
          id="services"
          className="relative isolate overflow-hidden bg-brand-bg px-5 py-18 sm:px-8 lg:px-10 lg:py-24"
        >
          <div className="section-flow section-flow-services absolute inset-0" aria-hidden="true" />
          <div className="relative z-10 mx-auto max-w-7xl">
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="mb-3 text-sm font-medium text-brand-accent">SERVICE</p>
                <h2 className="max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl">
                  服務項目
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-8 text-white/62">
                  電力、管線、空調與消防依現場需求整合規劃，從設計安裝到維修保養一併處理。
                </p>
              </div>
              <Link
                href="/product"
                className="inline-flex min-h-11 w-fit items-center justify-center rounded-full border border-white/18 px-5 text-sm font-medium text-white/78 transition hover:border-brand-accent hover:text-brand-accent"
              >
                查看工程實績
              </Link>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {serviceGroups.map((service) => (
                <article
                  key={service.label}
                  className="group overflow-hidden rounded-lg border border-white/10 bg-white/[0.035] transition duration-300 hover:border-brand-accent/35 hover:bg-white/[0.055] hover:shadow-[0_24px_80px_rgba(0,0,0,0.26)]"
                >
                  <div className="relative aspect-[4/3] bg-brand-surface-deep">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                      className="object-cover transition duration-500 group-hover:scale-[1.035]"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-sm font-semibold text-brand-accent">{service.label}</p>
                    <h3 className="mt-3 text-xl font-semibold leading-8 text-white">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-white/62">
                      {service.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-[#f3f5f7] px-5 py-18 text-[#111827] sm:px-8 lg:px-10 lg:py-24">
          <div className="soft-gradient-field absolute inset-0" aria-hidden="true" />
          <div className="relative z-10 mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.82fr_1fr] lg:items-center">
            <div>
              <p className="mb-3 text-sm font-semibold text-[#b45309]">PROCESS</p>
              <h2 className="text-4xl font-bold leading-tight sm:text-5xl">
                工程方式
              </h2>
              <p className="mt-5 text-lg leading-9 text-[#4b5563]">
                水電、空調與消防常牽涉不同管線與設備介面。竹城水電依照場域用途、既有設備、申請需求與後續維修條件，整合經銷、設計、安裝、維修、保養與檢測。
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {[
                  "工廠與公司機電配置",
                  "商店與大樓水電空調",
                  "住家給排水與照明",
                  "設備保養與檢測",
                ].map((item) => (
                  <p key={item} className="border-l-2 border-[#2563eb] pl-4 font-semibold">
                    {item}
                  </p>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {projectImages.map((project, index) => (
                <figure
                  key={project.title}
                  className={index === 1 ? "sm:mt-10" : index === 2 ? "sm:mt-20" : ""}
                >
                  <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-[#d1d5db]">
                    <Image
                      src={project.src}
                      alt={project.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 22vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-3 text-sm font-semibold text-[#374151]">
                    {project.title}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="relative isolate overflow-hidden bg-brand-surface-deep px-5 py-18 sm:px-8 lg:px-10 lg:py-24"
        >
          <div className="section-flow section-flow-contact absolute inset-0" aria-hidden="true" />
          <div className="relative z-10 mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.75fr_1fr] lg:items-end">
            <div>
              <p className="mb-3 text-sm font-medium text-brand-accent">INFO</p>
              <h2 className="text-4xl font-bold leading-tight text-white sm:text-5xl">
                聯絡資訊
              </h2>
              <p className="mt-5 text-lg leading-9 text-white/66">
                來電或寄信時可先說明場域類型、所在縣市、需要處理的系統與預計時間，竹城水電會依需求回覆。
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-5 transition duration-300 hover:border-brand-accent/35 hover:bg-white/[0.06]">
                <span className="block text-sm text-brand-accent">公司電話</span>
                <span className="mt-2 block text-xl font-semibold text-white">(03) 542-4513</span>
                <TrackedLink
                  href={phoneHref}
                  eventName="phone_click"
                  ctaLocation="contact"
                  ctaLabel="電話諮詢"
                  className="mt-4 inline-flex min-h-10 items-center justify-center rounded-full border border-brand-accent/50 px-4 text-sm font-medium text-brand-accent transition hover:bg-brand-accent hover:text-[#111827]"
                >
                  電話諮詢
                </TrackedLink>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-5 transition duration-300 hover:border-brand-accent/35 hover:bg-white/[0.06]">
                <span className="block text-sm text-brand-accent">工程諮詢</span>
                <span className="mt-2 block text-xl font-semibold text-white">0910-141556</span>
                <TrackedLink
                  href={mobileHref}
                  eventName="phone_click"
                  ctaLocation="contact"
                  ctaLabel={phoneCtaLabel}
                  className="mt-4 inline-flex min-h-10 items-center justify-center rounded-full border border-brand-accent/50 px-4 text-sm font-medium text-brand-accent transition hover:bg-brand-accent hover:text-[#111827]"
                >
                  {phoneCtaLabel}
                </TrackedLink>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-5 transition duration-300 hover:border-brand-accent/35 hover:bg-white/[0.06]">
                <span className="block text-sm text-brand-accent">公司電郵</span>
                <span className="mt-2 block text-base font-semibold text-white">
                  tel.t424513@msa.hinet.net
                </span>
                <TrackedLink
                  href={emailHref}
                  eventName="contact_click"
                  ctaLocation="contact"
                  ctaLabel="寄信洽詢"
                  className="mt-4 inline-flex min-h-10 items-center justify-center rounded-full border border-brand-accent/50 px-4 text-sm font-medium text-brand-accent transition hover:bg-brand-accent hover:text-[#111827]"
                >
                  寄信洽詢
                </TrackedLink>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-5 transition duration-300 hover:border-brand-accent/35 hover:bg-white/[0.06]">
                <span className="block text-sm text-brand-accent">公司地址</span>
                <span className="mt-2 block text-base font-semibold leading-7 text-white">
                  新竹市光華二街93-6號1樓
                </span>
                <TrackedLink
                  href={mapHref}
                  eventName="map_click"
                  ctaLocation="contact"
                  ctaLabel="查看位置"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-10 items-center justify-center rounded-full border border-brand-accent/50 px-4 text-sm font-medium text-brand-accent transition hover:bg-brand-accent hover:text-[#111827]"
                >
                  查看位置
                </TrackedLink>
              </div>
            </div>

            <div className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.04] lg:col-span-2">
              <iframe
                src={mapEmbedSrc}
                title="竹城水電工程有限公司位置地圖"
                className="h-[320px] w-full border-0 md:h-[420px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </section>

        <footer className="border-t border-white/10 bg-[#070c13] px-5 py-8 sm:px-8 lg:px-10">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-lg font-semibold text-white">竹城水電工程有限公司</p>
              <p className="mt-2 text-sm text-white/48">
                © {new Date().getFullYear()} Zhu City Plumbing & Electrical Engineering Co., Ltd.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-white/62">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
