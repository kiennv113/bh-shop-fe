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
  description?: string;
};

const eyebrow = "text-sm font-semibold uppercase tracking-[0.14em] text-[#2f6f4e] dark:text-[#83c89f]";
const heading = "mt-3 text-3xl font-bold leading-tight tracking-[-0.02em] text-balance sm:text-4xl";

export default function CategoryExplorer({
  products,
  categories,
}: {
  products: Product[];
  categories: Category[];
}) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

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
      ...categories.map(({ name, image, tagline, description }) => ({ name, image, tagline, description })),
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
      <section
        id="danh-muc"
        aria-labelledby="tieu-de-danh-muc"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 py-16 sm:px-6 md:scroll-mt-16 lg:px-8 lg:py-24"
      >
        <div className="max-w-2xl">
          <p className={eyebrow}>Danh mục sản phẩm</p>
          <h2 id="tieu-de-danh-muc" className={heading}>
            Chọn đồ theo từng không gian trong nhà
          </h2>
          <p className="mt-4 text-lg leading-8 text-[#46564c] dark:text-[#bdc9bf]">
            Chạm vào một nhóm để xem các mẫu tương ứng bên dưới.
          </p>
        </div>
        {categoryTiles.length === 0 ? (
          <p className="mt-8 text-sm leading-6 text-[#46564c] dark:text-[#bdc9bf]">
            Chưa có danh mục nào. Thêm danh mục trong trang Admin để hiển thị tại đây.
          </p>
        ) : (
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {categoryTiles.map((category) => {
              const count = counts.get(category.name) ?? 0;
              const isActive = activeCategory === category.name;

              return (
                <li
                  key={category.name}
                  className={`group relative flex flex-col overflow-hidden rounded-[22px] border-2 bg-white transition hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(23,35,29,0.14)] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#2f6f4e] dark:bg-[#1b251f] dark:has-[:focus-visible]:outline-[#83c89f] ${
                    isActive ? "border-[#2f6f4e] dark:border-[#83c89f]" : "border-transparent"
                  }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#dfe8de] dark:bg-[#243128]">
                    <Image
                      src={category.image}
                      alt={`Ảnh minh họa danh mục ${category.name}`}
                      fill
                      sizes="(min-width: 1280px) 300px, (min-width: 1024px) 25vw, 50vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col items-start p-3 sm:p-5">
                    <h3 className="text-base font-semibold leading-6 sm:text-lg">
                      {/* Lớp ::after phủ cả thẻ để bấm đâu cũng lọc được. */}
                      <button
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => selectCategory(isActive ? null : category.name, true)}
                        className="cursor-pointer text-left after:absolute after:inset-0 focus-visible:outline-none"
                      >
                        {category.name}
                      </button>
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-[#46564c] dark:text-[#bdc9bf]">
                      {category.description || category.tagline}
                    </p>
                    <p className="mt-auto pt-3">
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                          count > 0
                            ? "bg-[#2f6f4e] text-white"
                            : "bg-[#17231d]/6 text-[#46564c] dark:bg-white/10 dark:text-[#bdc9bf]"
                        }`}
                      >
                        {count > 0 ? `${count} mẫu sẵn` : "Nhận đặt theo yêu cầu"}
                      </span>
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section
        id="san-pham"
        aria-labelledby="tieu-de-san-pham"
        className="scroll-mt-28 bg-[#e8efe6] py-16 md:scroll-mt-16 dark:bg-[#141d18] lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className={eyebrow}>Sản phẩm</p>
            <h2 id="tieu-de-san-pham" className={heading}>
              Mẫu nội thất gỗ của xưởng
            </h2>
            <p className="mt-4 text-lg leading-8 text-[#46564c] dark:text-[#bdc9bf]">
              Có thể chỉnh kích thước và chất liệu theo thực tế căn phòng.
            </p>
          </div>

          <div className="pill-scroll mt-8 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Lọc sản phẩm theo danh mục">
            <button
              type="button"
              aria-pressed={activeCategory === null}
              onClick={() => selectCategory(null, false)}
              className={`min-h-11 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition active:translate-y-px ${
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
                  className={`min-h-11 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition active:translate-y-px ${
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
              ? `Đang xem nhóm “${activeCategory}”: ${visibleProducts.length} mẫu.`
              : `Hiển thị tất cả ${products.length} mẫu của xưởng.`}
          </p>

          {visibleProducts.length > 0 ? (
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleProducts.map((product) => (
                <li key={product.id}>
                  <article className="relative flex h-full flex-col overflow-hidden rounded-[28px] bg-[#f8faf5] shadow-[0_18px_48px_rgba(23,35,29,0.08)] transition hover:-translate-y-1 hover:shadow-[0_22px_58px_rgba(23,35,29,0.14)] dark:bg-[#1b251f]">
                    <div className="relative aspect-[4/5] bg-[#dfe8de] dark:bg-[#243128]">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#2f6f4e] dark:text-[#83c89f]">
                        {product.category}
                      </p>
                      <h3 className="mt-2 text-xl font-semibold leading-7">
                        <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0">
                          {product.name}
                        </Link>
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#46564c] dark:text-[#bdc9bf]">{product.note}</p>
                      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                        <p className="text-lg font-bold text-[#2f6f4e] dark:text-[#83c89f]">
                          <span className="mr-1 text-sm font-medium">Giá:</span>
                          {product.price}
                        </p>
                        {/* z-10 để nút nằm trên lớp liên kết phủ toàn thẻ. */}
                        <a
                          href="#lien-he"
                          className="relative z-10 inline-flex min-h-11 items-center rounded-full bg-[#2f6f4e] px-5 text-sm font-semibold text-white transition hover:bg-[#265b40] active:translate-y-px"
                        >
                          Tư vấn<span className="sr-only"> về {product.name}</span>
                        </a>
                      </div>
                    </div>
                  </article>
                </li>
              ))}
              <li className="flex flex-col justify-center rounded-[28px] border border-dashed border-[#2f6f4e]/45 p-7 sm:p-9 dark:border-[#83c89f]/40">
                <h3 className="text-2xl font-semibold leading-8">Cần kích thước hoặc loại gỗ khác?</h3>
                <p className="mt-3 leading-7 text-[#46564c] dark:text-[#bdc9bf]">
                  Xưởng nhận làm theo yêu cầu. Gửi số đo và ảnh phòng để được gợi ý mẫu phù hợp.
                </p>
                <a
                  href="#lien-he"
                  className="mt-6 inline-flex min-h-12 items-center justify-center self-start rounded-full border border-[#2f6f4e] px-6 text-sm font-semibold text-[#2f6f4e] transition hover:bg-[#2f6f4e] hover:text-white dark:border-[#83c89f] dark:text-[#83c89f] dark:hover:bg-[#83c89f] dark:hover:text-[#101713]"
                >
                  Đặt theo yêu cầu
                </a>
              </li>
            </ul>
          ) : (
            <div className="mt-8 rounded-[28px] border border-dashed border-[#2f6f4e]/35 bg-white/55 p-8 text-center sm:p-12 dark:border-[#83c89f]/30 dark:bg-white/6">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#2f6f4e]/10 text-[#2f6f4e] dark:bg-[#83c89f]/15 dark:text-[#83c89f]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7" aria-hidden="true">
                  <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
                  <circle cx="12" cy="12" r="3.5" />
                </svg>
              </span>
              <h3 className="mt-5 text-2xl font-semibold leading-8">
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