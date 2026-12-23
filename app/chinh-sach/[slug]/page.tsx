import Link from "next/link";
import { notFound } from "next/navigation";

import SiteFooter from "@/components/SiteFooter";
import { getPolicy } from "@/lib/policies";
import { findPolicy, POLICIES } from "@/lib/types/policy";

export const dynamic = "force-dynamic";

type PolicyPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PolicyPageProps) {
  const { slug } = await params;
  const info = findPolicy(slug);

  return {
    title: `${info?.title ?? "Không tìm thấy trang"} | Nội thất Bích Hường`,
  };
}

export default async function PolicyPage({ params }: PolicyPageProps) {
  const { slug } = await params;
  const info = findPolicy(slug);

  if (!info) {
    notFound();
  }

  const policy = await getPolicy(info);

  return (
    <main className="flex min-h-[100dvh] flex-col bg-[#f4f7f2] text-[#17231d] dark:bg-[#101713] dark:text-[#edf4ed]">
      <header className="border-b border-[#17231d]/10 bg-[#f4f7f2]/90 dark:border-white/10 dark:bg-[#101713]/88">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="text-lg font-semibold tracking-tight">
            Nội thất Bích Hường
          </Link>
          <Link
            href="/"
            className="rounded-full border border-[#17231d]/14 px-5 py-2.5 text-sm font-semibold transition hover:bg-white active:translate-y-px dark:border-white/16 dark:hover:bg-white/10"
          >
            Về trang chủ
          </Link>
        </nav>
      </header>

      <div className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 lg:py-16">
        <nav aria-label="Các chính sách" className="flex flex-wrap gap-2">
          {POLICIES.map((item) => (
            <Link
              key={item.slug}
              href={`/chinh-sach/${item.slug}`}
              aria-current={item.slug === info.slug ? "page" : undefined}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                item.slug === info.slug
                  ? "bg-[#2f6f4e] text-white"
                  : "border border-[#17231d]/12 bg-white/55 hover:bg-white dark:border-white/10 dark:bg-white/8 dark:hover:bg-white/12"
              }`}
            >
              {item.title}
            </Link>
          ))}
        </nav>

        <article className="mt-10">
          <h1 className="text-4xl font-semibold tracking-[-0.04em] text-balance sm:text-5xl">{policy.title}</h1>
          {policy.updatedAt ? (
            <p className="mt-3 text-sm text-[#526158] dark:text-[#bdc9bf]">
              Cập nhật ngày {new Date(policy.updatedAt).toLocaleDateString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })}
            </p>
          ) : null}
          {policy.content.replace(/<[^>]*>/g, "").trim() ? (
            // Nội dung đã được lọc trong lib/policies.ts.
            <div className="rich-text mt-8" dangerouslySetInnerHTML={{ __html: policy.content }} />
          ) : (
            <p className="mt-8 leading-8 text-[#526158] dark:text-[#bdc9bf]">
              Nội dung đang được cập nhật. Vui lòng gọi{" "}
              <a href="tel:0976992806" className="font-semibold text-[#2f6f4e] dark:text-[#83c89f]">
                0976.992.806
              </a>{" "}
              để được tư vấn.
            </p>
          )}
        </article>
      </div>

      <SiteFooter />
    </main>
  );
}
