"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

import type { Category } from "@/lib/types/category";
import type { Product } from "@/lib/types/product";

type CategoryDef = {
  name: string;
  image: string;
  tagline: string;
};

export default function CategoryExplorer({
  products,
  categories,
}: {
  products: Product[];
  categories: Category[];
}) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const featuredGroups = categories.slice(0, 4);

  const categoryTiles = useMemo<CategoryDef[]>(() => {
    const known = new Set(categories.map((category) => category.name));
    const extra: CategoryDef[] = [];

    for (const product of products) {
      const name = product.category.trim();
      if (!name || known.has(name)) continue;
      known.add(name);
      extra.push({
        name,
        image: product.image || "/images/khong-gian-can-ho.jpg",
        tagline: "Nhóm sản phẩm của xưởng",
      });
    }

    return [
      ...categories.map(({ name, image, tagline }) => ({ name, image, tagline })),
      ...extra,
    ];
  }, [products, categories]);

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const product of products) {
      map.set(product.category, (map.get(product.category) ?? 0) + 1);
    }
    return map;
  }, [products]);

  const visibleProducts = activeCategory
    ? products.filter((product) => product.category === activeCategory)
    : products;

  function selectCategory(name: string | null, scrollToProducts: boolean) {
    setActiveCategory(name);
    if (scrollToProducts) {
      document.getElementById("san-pham")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <>
      <section id="danh-muc" className="mx-auto max-w-7xl scroll-mt-16 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Mua theo nhu cầu trong nhà</h2>
          <p className="mt-4 text-lg leading-8 text-[#526158] dark:text-[#bdc9bf]">
            Mỗi nhóm sản phẩm được chọn theo độ bền, cảm giác sử dụng và khả năng phối cùng nhau.
          </p>
        </div>
        {featuredGroups.length > 0 ? (
        <div className="mt-10 grid gap-5 md:grid-cols-4 md:grid-rows-[240px_240px]">
          {featuredGroups.map((group, index) => (
            <article
              key={group.name}
              className={`group relative overflow-hidden rounded-[28px] bg-[#dfe8de] shadow-[0_20px_50px_rgba(23,35,29,0.08)] dark:bg-[#1b251f] ${
                index === 0 ? "md:col-span-2 md:row-span-2" : index === 3 ? "md:col-span-2" : ""
              }`}
            >
              <Image
                src={group.image}
                alt={`${group.name} phong cách hiện đại và thân thiện`}
                width={900}
                height={index === 0 || index === 3 ? 1100 : 700}
                className="h-full min-h-72 w-full object-cover transition duration-700 group-hover:scale-[1.04] md:min-h-0"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101713]/78 to-transparent p-5 text-white">
                <h3 className="text-2xl font-semibold tracking-[-0.03em]">{group.name}</h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-white/82">{group.description}</p>
              </div>
            </article>
          ))}
        </div>
        ) : null}

        <div className="mt-14 rounded-[28px] border border-[#17231d]/8 bg-white/55 p-6 shadow-[0_18px_48px_rgba(23,35,29,0.06)] sm:p-8 dark:border-white/10 dark:bg-white/6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#2f6f4e] dark:text-[#83c89f]">
                Danh mục sản phẩm
              </p>
              <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">Chọn nhanh nhóm đồ bạn đang tìm</h3>
            </div>
            <p className="text-sm text-[#526158] dark:text-[#bdc9bf]">Chạm vào một nhóm để lọc mẫu bên dưới.</p>
          </div>
          {categoryTiles.length === 0 ? (
            <p className="mt-8 text-sm leading-6 text-[#526158] dark:text-[#bdc9bf]">
              Chưa có danh mục nào. Thêm danh mục trong trang Admin để hiển thị tại đây.
            </p>
          ) : (
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 lg:grid-cols-8">
            {categoryTiles.map((category) => {
              const count = counts.get(category.name) ?? 0;
              const isActive = activeCategory === category.name;

              return (
                <button
                  key={category.name}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => selectCategory(isActive ? null : category.name, true)}
                  className="group flex flex-col items-center text-center focus:outline-none"
                >
                  <span
                    className={`relative block aspect-square w-full max-w-32 overflow-hidden rounded-full border-2 bg-[#dfe8de] transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_16px_36px_rgba(47,111,78,0.24)] group-focus-visible:ring-2 group-focus-visible:ring-[#2f6f4e] group-focus-visible:ring-offset-2 dark:bg-[#1b251f] ${
                      isActive
                        ? "border-[#2f6f4e] shadow-[0_14px_32px_rgba(47,111,78,0.28)] dark:border-[#83c89f]"
                        : "border-[#2f6f4e]/15 group-hover:border-[#2f6f4e]/60 dark:border-white/12 dark:group-hover:border-[#83c89f]/60"
                    }`}
                  >
                    <Image
                      src={category.image}
                      alt={`Ảnh minh họa danh mục ${category.name}`}
                      width={320}
                      height={320}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                    {isActive && (
                      <span className="absolute right-1 top-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#2f6f4e] text-white shadow-[0_6px_16px_rgba(16,23,19,0.35)]">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5" aria-hidden="true">
                          <path d="m5 13 4 4L19 7" />
                        </svg>
                      </span>
                    )}
                  </span>
                  <span
                    className={`mt-3 text-sm font-semibold leading-5 transition ${
                      isActive ? "text-[#2f6f4e] dark:text-[#83c89f]" : "group-hover:text-[#2f6f4e] dark:group-hover:text-[#83c89f]"
                    }`}
                  >
                    {category.name}
                  </span>
                  <span className="mt-1 text-xs leading-4 text-[#526158] dark:text-[#bdc9bf]">{category.tagline}</span>
                  <span
                    className={`mt-2 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      count > 0
                        ? "bg-[#2f6f4e]/10 text-[#2f6f4e] dark:bg-[#83c89f]/15 dark:text-[#83c89f]"
                        : "bg-[#17231d]/6 text-[#526158] dark:bg-white/10 dark:text-[#bdc9bf]"
                    }`}
                  >
                    {count > 0 ? `${count} mẫu sẵn` : "Nhận đặt theo yêu cầu"}
                  </span>
                </button>
              );
            })}
          </div>
          )}
        </div>
      </section>

      <section id="san-pham" className="scroll-mt-16 bg-[#e8efe6] py-20 dark:bg-[#141d18] lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Mẫu được hỏi nhiều</h2>
            <p className="mt-4 text-lg leading-8 text-[#526158] dark:text-[#bdc9bf]">
              Bảng giá rõ ràng, có thể chỉnh kích thước và chất liệu theo thực tế căn phòng.
            </p>
          </div>

          <div className="pill-scroll mt-8 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Lọc sản phẩm theo danh mục">
            <button
              type="button"
              aria-pressed={activeCategory === null}
              onClick={() => selectCategory(null, false)}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition active:translate-y-px ${
                activeCategory === null
                  ? "bg-[#2f6f4e] text-white shadow-[0_10px_26px_rgba(47,111,78,0.26)]"
                  : "border border-[#17231d]/15 bg-white/60 text-[#44534a] hover:border-[#2f6f4e]/50 hover:text-[#2f6f4e] dark:border-white/15 dark:bg-white/8 dark:text-[#c1cec2] dark:hover:text-[#83c89f]"
              }`}
            >
              Tất cả ({products.length})
            </button>
            {categoryTiles.map((category) => {
              const count = counts.get(category.name) ?? 0;
              const isActive = activeCategory === category.name;

              return (
                <button
                  key={category.name}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => selectCategory(isActive ? null : category.name, false)}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition active:translate-y-px ${
                    isActive
                      ? "bg-[#2f6f4e] text-white shadow-[0_10px_26px_rgba(47,111,78,0.26)]"
                      : "border border-[#17231d]/15 bg-white/60 text-[#44534a] hover:border-[#2f6f4e]/50 hover:text-[#2f6f4e] dark:border-white/15 dark:bg-white/8 dark:text-[#c1cec2] dark:hover:text-[#83c89f]"
                  }`}
                >
                  {category.name} ({count})
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-sm text-[#526158] dark:text-[#bdc9bf]" aria-live="polite">
            {activeCategory
              ? `Đang xem nhóm “${activeCategory}” — ${visibleProducts.length} mẫu.`
              : `Hiển thị tất cả ${products.length} mẫu của xưởng.`}
          </p>

          {visibleProducts.length > 0 ? (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {visibleProducts.map((product) => (
                <article key={product.id} className="flex flex-col overflow-hidden rounded-[28px] bg-[#f8faf5] shadow-[0_18px_48px_rgba(23,35,29,0.08)] transition hover:-translate-y-1 hover:shadow-[0_22px_58px_rgba(23,35,29,0.12)] dark:bg-[#1b251f]">
                  <Link href={`/products/${product.slug}`} className="flex flex-1 flex-col" aria-label={`Xem chi tiết ${product.name}`}>
                    <Image
                      src={product.image}
                      alt={`${product.name} trong không gian nội thất gia đình`}
                      width={800}
                      height={700}
                      className="aspect-[1.1] w-full object-cover"
                    />
                    <div className="flex flex-1 flex-col p-5">
                      <p className="truncate text-xs font-semibold uppercase tracking-[0.14em] text-[#2f6f4e] dark:text-[#83c89f]">{product.category}</p>
                      <h3 className="mt-2 line-clamp-2 min-h-14 text-xl font-semibold tracking-[-0.025em]">{product.name}</h3>
                      <p className="mt-2 line-clamp-2 min-h-12 text-sm leading-6 text-[#526158] dark:text-[#bdc9bf]">{product.note}</p>
                      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                        <p className="text-lg font-semibold text-[#2f6f4e] dark:text-[#83c89f]">{product.price}</p>
                        <span className="rounded-full border border-[#2f6f4e]/30 px-4 py-2 text-sm font-semibold text-[#2f6f4e] dark:border-[#83c89f]/40 dark:text-[#83c89f]">
                          Chi tiết
                        </span>
                      </div>
                    </div>
                  </Link>
                  <div className="px-5 pb-5">
                    <a
                      href="#lien-he"
                      className="inline-flex w-full justify-center rounded-full bg-[#2f6f4e] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#265b40] active:translate-y-px"
                    >
                      Tư vấn
                    </a>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-[28px] border border-dashed border-[#2f6f4e]/35 bg-white/55 p-8 text-center sm:p-12 dark:border-[#83c89f]/30 dark:bg-white/6">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#2f6f4e]/10 text-[#2f6f4e] dark:bg-[#83c89f]/15 dark:text-[#83c89f]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7" aria-hidden="true">
                  <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
                  <circle cx="12" cy="12" r="3.5" />
                </svg>
              </span>
              <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em]">
                Nhóm “{activeCategory}” đang nhận đặt theo yêu cầu
              </h3>
              <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-[#526158] dark:text-[#bdc9bf]">
                Xưởng chưa đăng mẫu sẵn cho nhóm này. Gửi kích thước và ảnh phòng, Bích Hường sẽ gợi ý mẫu cùng nhóm và báo giá trong ngày.
              </p>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href="#lien-he"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-[#2f6f4e] px-6 text-sm font-semibold text-white shadow-[0_14px_34px_rgba(47,111,78,0.26)] transition hover:bg-[#265b40] active:translate-y-px"
                >
                  Nhận tư vấn nhóm này
                </a>
                <button
                  type="button"
                  onClick={() => selectCategory(null, false)}
                  className="inline-flex h-12 items-center justify-center rounded-full border border-[#17231d]/18 bg-white/60 px-6 text-sm font-semibold text-[#17231d] transition hover:bg-white active:translate-y-px dark:border-white/18 dark:bg-white/8 dark:text-white dark:hover:bg-white/12"
                >
                  Xem tất cả sản phẩm
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}