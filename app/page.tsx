import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cache } from "react";

import CategoryExplorer from "@/components/CategoryExplorer";
import SiteFooter from "@/components/SiteFooter";
import { getAllCategories } from "@/lib/categories";
import { getAllProducts } from "@/lib/products";
import { SITE, SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

const PAGE_TITLE = "Nội thất gỗ tự nhiên tại Phú Thọ | Nội thất Bích Hường";
const PAGE_DESCRIPTION =
  "Nội thất Bích Hường sản xuất bàn ghế, giường tủ, sập thờ gỗ tự nhiên tại Xuân Lãng, Phú Thọ. Nhận làm theo yêu cầu. Hotline/Zalo 0976.992.806.";
const FALLBACK_IMAGE = "/images/khong-gian-can-ho.jpg";

// Dùng chung một lần truy vấn cho cả metadata và nội dung trang.
const getProducts = cache(getAllProducts);

export async function generateMetadata(): Promise<Metadata> {
  const [featured] = await getProducts();
  const image = featured?.image
    ? { url: featured.image, alt: featured.name }
    : { url: FALLBACK_IMAGE, alt: "Không gian phòng khách với sofa và bàn trà gỗ" };

  return {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: "vi_VN",
      url: "/",
      siteName: SITE.name,
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      images: [image],
    },
  };
}

const navLinks = [
  { href: "#danh-muc", label: "Danh mục" },
  { href: "#san-pham", label: "Sản phẩm" },
  { href: "#dich-vu", label: "Dịch vụ" },
  { href: "#lien-he", label: "Liên hệ" },
];

const specialties = [
  "Nội thất phòng ngủ",
  "Nội thất phòng khách",
  "Nội thất phòng ăn",
  "Sập thờ",
  "Thiết kế, thi công công trình",
];

const services = [
  "Tư vấn phối màu theo ảnh phòng thật",
  "Đo đạc tại nhà trong khu vực nội thành",
  "Giao lắp đúng hẹn, dọn sạch bao bì",
  "Đổi mẫu trong 7 ngày nếu không hợp không gian",
];

const rooms = ["Phòng ngủ", "Phòng khách", "Góc làm việc", "Bếp ăn", "Căn hộ nhỏ", "Nhà mới cưới"];

const primaryButton =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-[#2f6f4e] px-7 text-sm font-semibold text-white transition hover:bg-[#265b40] active:translate-y-px";
const secondaryButton =
  "inline-flex min-h-12 items-center justify-center rounded-full border border-[#17231d]/25 px-7 text-sm font-semibold transition hover:bg-white active:translate-y-px dark:border-white/25 dark:hover:bg-white/10";
const eyebrow = "text-sm font-semibold uppercase tracking-[0.14em] text-[#2f6f4e] dark:text-[#83c89f]";

export default async function Home() {
  const [products, categories] = await Promise.all([getProducts(), getAllCategories()]);

  // Ảnh đầu trang là sản phẩm thật mới nhất của xưởng; chỉ dùng ảnh minh họa khi chưa có sản phẩm.
  const [featured, second] = products.filter((product) => product.image);

  const absoluteUrl = (path: string) => new URL(path, SITE_URL).toString();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FurnitureStore",
        "@id": `${SITE_URL}/#store`,
        name: SITE.name,
        description: PAGE_DESCRIPTION,
        url: `${SITE_URL}/`,
        telephone: SITE.phoneInternational,
        image: absoluteUrl(featured?.image ?? FALLBACK_IMAGE),
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE.street,
          addressLocality: SITE.locality,
          addressRegion: SITE.region,
          addressCountry: "VN",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE.name,
        url: `${SITE_URL}/`,
        inLanguage: "vi-VN",
        publisher: { "@id": `${SITE_URL}/#store` },
      },
      ...(products.length > 0
        ? [
            {
              "@type": "ItemList",
              name: "Sản phẩm nội thất",
              itemListElement: products.map((product, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: product.name,
                url: absoluteUrl(`/products/${product.slug}`),
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <div className="min-h-[100dvh] bg-[#f4f7f2] text-[#17231d] dark:bg-[#101713] dark:text-[#edf4ed]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <a
        href="#noi-dung"
        className="sr-only z-30 rounded-full bg-[#17231d] px-5 py-3 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-3"
      >
        Bỏ qua đến nội dung
      </a>

      <header className="sticky top-0 z-20 border-b border-[#17231d]/10 bg-[#f4f7f2]/95 backdrop-blur-xl dark:border-white/10 dark:bg-[#101713]/95">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex h-16 items-center text-lg font-bold tracking-tight">
            {SITE.name}
          </Link>
          <nav aria-label="Điều hướng chính" className="order-last w-full md:order-none md:w-auto">
            <ul className="flex justify-between text-sm font-medium text-[#44534a] dark:text-[#c1cec2] md:gap-8">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a className="inline-flex h-11 items-center transition hover:text-[#2f6f4e] dark:hover:text-[#83c89f]" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a href={SITE.phoneHref} className={`${primaryButton} !min-h-11 !px-5`}>
            <span className="sm:hidden">Gọi ngay</span>
            <span className="hidden sm:inline">Gọi {SITE.phoneDisplay}</span>
          </a>
        </div>
      </header>

      <main id="noi-dung" tabIndex={-1}>
        <section
          aria-labelledby="tieu-de-trang"
          className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8 lg:py-16"
        >
          <div>
            <p className={eyebrow}>Xưởng nội thất tại Xuân Lãng, Phú Thọ</p>
            <h1
              id="tieu-de-trang"
              className="mt-4 text-4xl font-bold leading-[1.18] tracking-[-0.025em] text-balance sm:text-5xl lg:text-[3.5rem]"
            >
              Nội thất gỗ tự nhiên cho ngôi nhà bền đẹp theo năm tháng
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[#46564c] dark:text-[#bdc9bf]">
              Nội thất Bích Hường chuyên sản xuất giường tủ, bàn ghế, đồ trang trí nội thất và nhận làm trọn gói công trình
              theo yêu cầu.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#san-pham" className={primaryButton}>
                Xem sản phẩm
              </a>
              <a href="#lien-he" className={secondaryButton}>
                Nhận tư vấn
              </a>
            </div>
            <p className="mt-8 border-l-2 border-[#2f6f4e] pl-4 text-sm leading-6 text-[#46564c] dark:border-[#83c89f] dark:text-[#bdc9bf]">
              <strong className="block font-semibold text-[#17231d] dark:text-white">Tư vấn miễn phí trong ngày</strong>
              Gửi ảnh phòng, nhận gợi ý kích thước và màu phù hợp.
            </p>
          </div>

          <div className={second ? "pb-10 sm:pb-14" : undefined}>
            <figure className={`relative ${second ? "mr-10 sm:mr-24" : ""}`}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[#dfe8de] shadow-[0_24px_70px_rgba(23,35,29,0.16)] dark:bg-[#1b251f]">
                <Image
                  src={featured?.image ?? "/images/hero-phong-khach.jpg"}
                  alt={featured?.name ?? "Phòng khách với sofa da màu nâu cam, tủ thấp và gương tròn"}
                  fill
                  sizes="(min-width: 1280px) 480px, (min-width: 1024px) 38vw, 90vw"
                  loading="eager"
                  fetchPriority="high"
                  className="object-cover"
                />
              </div>
              {featured ? (
                <figcaption className="absolute left-3 top-3 max-w-[85%]">
                  <Link
                    href={`/products/${featured.slug}`}
                    className="block rounded-2xl bg-white/95 px-4 py-3 text-[#17231d] shadow-[0_10px_30px_rgba(23,35,29,0.18)] transition hover:bg-white"
                  >
                    <span className="line-clamp-2 text-sm font-semibold leading-5">{featured.name}</span>
                    <span className="mt-1 block text-xs font-medium text-[#2f6f4e]">Xem chi tiết →</span>
                  </Link>
                </figcaption>
              ) : null}
              {second ? (
                <Link
                  href={`/products/${second.slug}`}
                  className="absolute -bottom-10 -right-10 block w-[58%] overflow-hidden rounded-[22px] border-4 border-[#f4f7f2] bg-[#dfe8de] shadow-[0_18px_50px_rgba(23,35,29,0.24)] sm:-bottom-14 sm:-right-24 dark:border-[#101713]"
                >
                  <span className="relative block aspect-[4/3]">
                    <Image
                      src={second.image}
                      alt={second.name}
                      fill
                      sizes="(min-width: 1024px) 300px, 55vw"
                      loading="eager"
                      className="object-cover"
                    />
                  </span>
                </Link>
              ) : null}
            </figure>
          </div>
        </section>

        <div className="border-y border-[#17231d]/10 dark:border-white/10">
          <ul
            aria-label="Lĩnh vực sản xuất"
            className="mx-auto flex max-w-7xl flex-wrap justify-center gap-x-8 gap-y-2 px-4 py-5 text-sm font-semibold text-[#44534a] sm:px-6 lg:justify-between lg:px-8 dark:text-[#c1cec2]"
          >
            {specialties.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#2f6f4e] dark:bg-[#83c89f]" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <CategoryExplorer products={products} categories={categories} />

        <section
          id="dich-vu"
          aria-labelledby="tieu-de-dich-vu"
          className="mx-auto grid max-w-7xl scroll-mt-28 gap-10 px-4 py-16 sm:px-6 md:scroll-mt-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8 lg:py-24"
        >
          <div>
            <p className={eyebrow}>Dịch vụ</p>
            <h2 id="tieu-de-dich-vu" className="mt-3 text-3xl font-bold leading-tight tracking-[-0.02em] text-balance sm:text-4xl">
              Không chỉ bán, còn giúp bạn chọn đúng
            </h2>
            <p className="mt-4 text-lg leading-8 text-[#46564c] dark:text-[#bdc9bf]">
              Đội tư vấn hỏi kỹ thói quen sinh hoạt trước khi đề xuất kích thước, màu sắc và cách đặt đồ.
            </p>
            <ul aria-label="Không gian được tư vấn" className="mt-6 flex flex-wrap gap-2">
              {rooms.map((room) => (
                <li key={room} className="rounded-full border border-[#17231d]/15 px-4 py-2 text-sm font-medium text-[#44534a] dark:border-white/15 dark:text-[#c1cec2]">
                  {room}
                </li>
              ))}
            </ul>
          </div>
          <ol className="divide-y divide-[#17231d]/10 border-y border-[#17231d]/10 dark:divide-white/10 dark:border-white/10">
            {services.map((service, index) => (
              <li key={service} className="flex items-center gap-5 py-6">
                <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#2f6f4e]/10 text-sm font-bold text-[#2f6f4e] dark:bg-[#83c89f]/15 dark:text-[#83c89f]">
                  {index + 1}
                </span>
                <h3 className="text-lg font-semibold leading-7 sm:text-xl">{service}</h3>
              </li>
            ))}
          </ol>
        </section>

        <section
          id="lien-he"
          aria-labelledby="tieu-de-lien-he"
          className="mx-auto max-w-7xl scroll-mt-28 px-4 pb-16 sm:px-6 md:scroll-mt-16 lg:px-8 lg:pb-24"
        >
          <div className="on-dark grid overflow-hidden rounded-[32px] bg-[#17231d] text-white shadow-[0_30px_90px_rgba(23,35,29,0.24)] lg:grid-cols-[1fr_0.9fr]">
            <div className="p-7 sm:p-10 lg:p-14">
              <h2 id="tieu-de-lien-he" className="max-w-xl text-3xl font-bold leading-tight tracking-[-0.02em] text-balance sm:text-4xl">
                Gửi số đo phòng, nhận gợi ý món đồ vừa vặn
              </h2>
              <p className="mt-5 max-w-lg text-lg leading-8 text-white/80">
                Cho chúng tôi biết phong cách bạn thích, Nội thất Bích Hường sẽ gợi ý bộ nội thất phù hợp ngân sách.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={SITE.phoneHref}
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#83c89f] px-7 text-sm font-semibold text-[#101713] transition hover:bg-[#9edbb6] active:translate-y-px"
                >
                  Gọi {SITE.phoneDisplay}
                </a>
                <a
                  href={SITE.zaloHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/35 px-7 text-sm font-semibold transition hover:bg-white/10 active:translate-y-px"
                >
                  Nhắn Zalo
                </a>
              </div>
              <address className="mt-8 border-t border-white/15 pt-5 text-sm not-italic leading-6 text-white/80">
                <strong className="font-semibold text-white">Địa chỉ xưởng và showroom:</strong> {SITE.street},{" "}
                {SITE.locality}, tỉnh {SITE.region}
              </address>
            </div>
            <div className="relative min-h-72">
              <Image
                src={FALLBACK_IMAGE}
                alt="Phòng khách màu trung tính với sofa chữ L, bàn trà tròn bằng gỗ và tranh treo tường"
                fill
                sizes="(min-width: 1024px) 580px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
