import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getAllProducts, getProductBySlug } from "@/lib/products";

export const dynamic = "force-dynamic";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: "Không tìm thấy sản phẩm | Mộc Nhà",
    };
  }

  return {
    title: `${product.name} | Mộc Nhà`,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = (await getAllProducts())
    .filter((item) => item.slug !== product.slug)
    .slice(0, 3);

  return (
    <main className="min-h-[100dvh] bg-[#f4f7f2] text-[#17231d] dark:bg-[#101713] dark:text-[#edf4ed]">
      <header className="border-b border-[#17231d]/10 bg-[#f4f7f2]/90 dark:border-white/10 dark:bg-[#101713]/88">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="text-lg font-semibold tracking-tight">
            Mộc Nhà
          </Link>
          <Link
            href="/#san-pham"
            className="rounded-full border border-[#17231d]/14 px-5 py-2.5 text-sm font-semibold text-[#17231d] transition hover:bg-white active:translate-y-px dark:border-white/16 dark:text-white dark:hover:bg-white/10"
          >
            Quay lại
          </Link>
        </nav>
      </header>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8 lg:py-20">
        <div className="overflow-hidden rounded-[32px] bg-[#dfe8de] shadow-[0_24px_70px_rgba(23,35,29,0.12)] dark:bg-[#1b251f]">
          <Image
            src={product.image}
            alt={`${product.name} trong không gian nội thất gia đình`}
            width={1000}
            height={875}
            priority
            className="aspect-[1.08] h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#2f6f4e] dark:text-[#83c89f]">
            {product.category}
          </p>
          <h1 className="mt-5 text-5xl font-semibold leading-[0.98] tracking-[-0.055em] text-balance sm:text-6xl">
            {product.name}
          </h1>
          <p className="mt-5 text-2xl font-semibold text-[#2f6f4e] dark:text-[#83c89f]">{product.price}</p>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#526158] dark:text-[#bdc9bf]">
            {product.description}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="tel:0901234567"
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#2f6f4e] px-6 text-sm font-semibold text-white shadow-[0_14px_34px_rgba(47,111,78,0.26)] transition hover:bg-[#265b40] active:translate-y-px"
            >
              Gọi tư vấn
            </a>
            <Link
              href="/#san-pham"
              className="inline-flex h-12 items-center justify-center rounded-full border border-[#17231d]/18 bg-white/50 px-6 text-sm font-semibold text-[#17231d] transition hover:bg-white active:translate-y-px dark:border-white/18 dark:bg-white/8 dark:text-white dark:hover:bg-white/12"
            >
              Xem mẫu khác
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-4 pb-20 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8 lg:pb-28">
        <div className="rounded-[28px] bg-white/62 p-6 shadow-[0_18px_48px_rgba(23,35,29,0.07)] dark:bg-white/7">
          <h2 className="text-3xl font-semibold tracking-[-0.04em]">Thông tin nhanh</h2>
          <dl className="mt-6 space-y-5 text-sm leading-6">
            <div>
              <dt className="font-semibold text-[#2f6f4e] dark:text-[#83c89f]">Kích thước</dt>
              <dd className="mt-1 text-[#526158] dark:text-[#bdc9bf]">{product.dimensions}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#2f6f4e] dark:text-[#83c89f]">Chất liệu</dt>
              <dd className="mt-1 text-[#526158] dark:text-[#bdc9bf]">{product.material}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#2f6f4e] dark:text-[#83c89f]">Chăm sóc</dt>
              <dd className="mt-1 text-[#526158] dark:text-[#bdc9bf]">{product.care}</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-[28px] bg-[#e8efe6] p-6 dark:bg-[#141d18]">
          <h2 className="text-3xl font-semibold tracking-[-0.04em]">Điểm phù hợp</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {product.details.map((detail) => (
              <div key={detail} className="rounded-[22px] bg-[#f8faf5] p-5 text-[#44534a] shadow-[0_14px_34px_rgba(23,35,29,0.06)] dark:bg-[#1b251f] dark:text-[#c1cec2]">
                {detail}
              </div>
            ))}
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 ? (
        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
          <h2 className="text-3xl font-semibold tracking-[-0.04em]">Mẫu khác</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            {relatedProducts.map((item) => (
              <Link
                key={item.id}
                href={`/products/${item.slug}`}
                className="overflow-hidden rounded-[24px] bg-white shadow-[0_18px_48px_rgba(23,35,29,0.08)] dark:bg-[#1b251f]"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  width={600}
                  height={420}
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="p-4">
                  <p className="font-semibold">{item.name}</p>
                  <p className="mt-1 text-sm text-[#2f6f4e] dark:text-[#83c89f]">{item.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
