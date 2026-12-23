import Image from "next/image";

import CategoryExplorer from "@/components/CategoryExplorer";
import SiteFooter from "@/components/SiteFooter";
import { getAllCategories } from "@/lib/categories";
import { getAllProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

const services = [
  "Tư vấn phối màu theo ảnh phòng thật",
  "Đo đạc tại nhà trong khu vực nội thành",
  "Giao lắp đúng hẹn, dọn sạch bao bì",
  "Đổi mẫu trong 7 ngày nếu không hợp không gian",
];

const rooms = ["Phòng ngủ", "Phòng khách", "Góc làm việc", "Bếp ăn", "Căn hộ nhỏ", "Nhà mới cưới"];

export default async function Home() {
  const [products, categories] = await Promise.all([getAllProducts(), getAllCategories()]);

  return (
    <main className="min-h-[100dvh] bg-[#f4f7f2] text-[#17231d] dark:bg-[#101713] dark:text-[#edf4ed]">
      <header className="sticky top-0 z-20 border-b border-[#17231d]/10 bg-[#f4f7f2]/90 backdrop-blur-xl dark:border-white/10 dark:bg-[#101713]/88">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#top" className="text-lg font-semibold tracking-tight" aria-label="Về đầu trang Nội thất Bích Hường">
            Nội thất Bích Hường
          </a>
          <div className="hidden items-center gap-7 text-sm font-medium text-[#44534a] dark:text-[#c1cec2] md:flex">
            <a className="transition hover:text-[#17231d] dark:hover:text-white" href="#danh-muc">
              Danh mục
            </a>
            <a className="transition hover:text-[#17231d] dark:hover:text-white" href="#san-pham">
              Sản phẩm
            </a>
            <a className="transition hover:text-[#17231d] dark:hover:text-white" href="#dich-vu">
              Dịch vụ
            </a>
            <a className="transition hover:text-[#17231d] dark:hover:text-white" href="#lien-he">
              Liên hệ
            </a>
          </div>
          <a
            href="#san-pham"
            className="rounded-full bg-[#2f6f4e] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(47,111,78,0.22)] transition hover:bg-[#265b40] active:translate-y-px"
          >
            Xem hàng
          </a>
        </nav>
      </header>

      <section id="top" className="mx-auto grid min-h-[calc(100dvh-4rem)] max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:py-16">
        <div className="max-w-2xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-[#2f6f4e] dark:text-[#83c89f]">
            Nội thất cho ngôi nhà của bạn
          </p>
          <h1 className="text-5xl font-semibold leading-[0.98] tracking-[-0.055em] text-balance sm:text-6xl lg:text-7xl">
            Chọn giường, tủ, bàn ghế thật thẩm mĩ, đẹp và bền bỉ với thời gian.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#526158] dark:text-[#bdc9bf]">
            Nội thất Bích Hường giúp bạn mua nội thất sang trọng, hiện đại cao cấp.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#san-pham"
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#2f6f4e] px-6 text-sm font-semibold text-white shadow-[0_14px_34px_rgba(47,111,78,0.26)] transition hover:bg-[#265b40] active:translate-y-px"
            >
              Xem hàng
            </a>
            <a
              href="#lien-he"
              className="inline-flex h-12 items-center justify-center rounded-full border border-[#17231d]/18 bg-white/50 px-6 text-sm font-semibold text-[#17231d] transition hover:bg-white active:translate-y-px dark:border-white/18 dark:bg-white/8 dark:text-white dark:hover:bg-white/12"
            >
              Nhận tư vấn
            </a>
          </div>
        </div>

        <div className="relative grid grid-cols-[0.8fr_1fr] items-end gap-4 lg:gap-5">
          <div className="relative mb-10 overflow-hidden rounded-[28px] bg-[#dfe8de] shadow-[0_24px_70px_rgba(23,35,29,0.12)] dark:bg-[#1b251f]">
            <Image
              src="/images/hero-phong-ngu.jpg"
              alt="Phòng ngủ sáng với giường gỗ và chăn vải mềm"
              width={760}
              height={980}
              priority
              className="aspect-[0.78] h-full w-full object-cover"
            />
          </div>
          <div className="relative overflow-hidden rounded-[28px] bg-[#dfe8de] shadow-[0_24px_70px_rgba(23,35,29,0.14)] dark:bg-[#1b251f]">
            <Image
              src="/images/hero-phong-khach.jpg"
              alt="Phòng khách có sofa, bàn gỗ và tủ thấp hiện đại"
              width={880}
              height={1120}
              priority
              className="aspect-[0.78] h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-4 right-4 rounded-[24px] border border-white/70 bg-white/86 p-4 shadow-[0_18px_50px_rgba(23,35,29,0.14)] backdrop-blur dark:border-white/10 dark:bg-[#17231d]/86">
            <p className="text-sm font-semibold">Tư vấn miễn phí trong ngày</p>
            <p className="mt-1 text-sm text-[#526158] dark:text-[#bdc9bf]">Gửi ảnh phòng, nhận gợi ý kích thước và màu phù hợp.</p>
          </div>
        </div>
      </section>

      <CategoryExplorer products={products} categories={categories} />

      <section id="dich-vu" className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-28">
        <div>
          <h2 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Không chỉ bán, còn giúp bạn chọn đúng.</h2>
          <p className="mt-5 text-lg leading-8 text-[#526158] dark:text-[#bdc9bf]">
            Đội tư vấn hỏi kỹ thói quen sinh hoạt trước khi đề xuất kích thước, màu vải và cách đặt đồ.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {rooms.map((room) => (
              <span key={room} className="rounded-full border border-[#17231d]/12 bg-white/55 px-4 py-2 text-sm font-medium text-[#44534a] dark:border-white/10 dark:bg-white/8 dark:text-[#c1cec2]">
                {room}
              </span>
            ))}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {services.map((service, index) => (
            <div key={service} className="rounded-[28px] bg-white/62 p-6 shadow-[0_18px_48px_rgba(23,35,29,0.07)] dark:bg-white/7">
              <p className="text-sm font-semibold text-[#2f6f4e] dark:text-[#83c89f]">0{index + 1}</p>
              <h3 className="mt-5 text-2xl font-semibold tracking-[-0.035em]">{service}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
        <div className="grid overflow-hidden rounded-[32px] bg-[#17231d] text-white shadow-[0_30px_90px_rgba(23,35,29,0.24)] lg:grid-cols-[1fr_0.9fr]">
          <div className="p-8 sm:p-10 lg:p-14">
            <h2 className="max-w-xl text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Một góc nhà gọn hơn bắt đầu từ món đồ vừa vặn.</h2>
            <p className="mt-5 max-w-lg text-lg leading-8 text-white/72">
              Gửi số đo phòng và phong cách bạn thích. Nội thất Bích Hường sẽ gợi ý combo nội thất phù hợp ngân sách.
            </p>
            <a
              id="lien-he"
              href="tel:0976992806"
              className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-[#83c89f] px-6 text-sm font-semibold text-[#101713] transition hover:bg-[#9edbb6] active:translate-y-px"
            >
              Gọi 0976.992.806
            </a>
          </div>
          <div className="relative min-h-80">
            <Image
              src="/images/khong-gian-can-ho.jpg"
              alt="Không gian căn hộ gọn gàng với bàn ghế và tủ gỗ"
              width={1000}
              height={850}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}