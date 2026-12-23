import Image from "next/image";

import CategoryExplorer from "@/components/CategoryExplorer";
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

const footerIcons = {
  card: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  phone: (
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
  ),
  mail: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </>
  ),
  facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  youtube: (
    <>
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </>
  ),
  tiktok: (
    <>
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </>
  ),
  chevron: <path d="m9 18 6-6-6-6" />,
};

function FooterIcon({ name }: { name: keyof typeof footerIcons }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 h-4 w-4 shrink-0"
      aria-hidden="true"
    >
      {footerIcons[name]}
    </svg>
  );
}

const contactRows: { icon: keyof typeof footerIcons; label: string; value: string }[] = [
  { icon: "card", label: "Mã số thuế", value: "Đang cập nhật" },
  { icon: "pin", label: "Địa chỉ", value: "TDP Hồng Hồ, xã Xuân Lãng, tỉnh Phú Thọ" },
  { icon: "pin", label: "Showroom", value: "TDP Hồng Hồ, xã Xuân Lãng, tỉnh Phú Thọ" },
  { icon: "phone", label: "Hotline / Zalo", value: "0976.992.806" },
  { icon: "mail", label: "Email", value: "Đang cập nhật" },
  { icon: "facebook", label: "Facebook", value: "Đang cập nhật" },
];

const footerColumns: { title: string; links: { label: string; icon: keyof typeof footerIcons }[] }[] = [
  {
    title: "Hỗ trợ khách hàng",
    links: [
      { label: "Hướng dẫn mua hàng trực tuyến", icon: "chevron" },
      { label: "Hướng dẫn thanh toán", icon: "chevron" },
      { label: "Trở thành đối tác kinh doanh", icon: "chevron" },
    ],
  },
  {
    title: "Chính sách",
    links: [
      { label: "Chính sách bảo hành", icon: "chevron" },
      { label: "Chính sách bảo mật", icon: "chevron" },
      { label: "Chính sách đổi trả hàng", icon: "chevron" },
      { label: "Chính sách giao hàng", icon: "chevron" },
    ],
  },
  {
    title: "Thông tin về Bích Hường",
    links: [
      { label: "Giới thiệu Nội thất Bích Hường", icon: "chevron" },
      { label: "Thông tin liên hệ", icon: "chevron" },
      { label: "Bản đồ hệ thống cửa hàng", icon: "chevron" },
      { label: "Thông tin tuyển dụng", icon: "chevron" },
    ],
  },
  {
    title: "Cộng đồng Bích Hường",
    links: [
      { label: "YouTube", icon: "youtube" },
      { label: "Facebook", icon: "facebook" },
      { label: "TikTok", icon: "tiktok" },
      { label: "Email liên hệ", icon: "mail" },
    ],
  },
];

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

      <footer className="bg-[#101713] text-[#bdc9bf]">
        <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
          <div className="grid gap-5 lg:grid-cols-12">
            <div className="rounded-[10px] border border-[#83c89f]/70 px-5 py-4 lg:col-span-7">
              <h4 className="text-lg font-semibold uppercase tracking-wide text-[#83c89f]">Nội thất Bích Hường</h4>
              <p className="mt-3 leading-7 text-white">
                Chuyên sản xuất giường tủ, bàn ghế, đồ trang trí nội thất. Nhận làm trọn gói các công trình theo yêu cầu của khách hàng.
              </p>
              <ul className="mt-4 space-y-2.5 text-sm leading-6">
                {contactRows.map((row) => (
                  <li key={row.label} className="flex gap-2.5">
                    <span className="flex items-start gap-2 font-semibold text-[#83c89f]">
                      <FooterIcon name={row.icon} />
                      {row.label}:
                    </span>
                    <span className="text-white">{row.value}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[10px] border border-[#83c89f]/70 px-5 py-4 lg:col-span-5">
              <h4 className="text-lg font-semibold uppercase tracking-wide text-[#83c89f]">Tài khoản</h4>
              <p className="mt-3 text-sm leading-7 text-[#83c89f]">
                Ngân hàng: Đang cập nhật — Số tài khoản: Đang cập nhật — Chủ tài khoản: Đang cập nhật
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h4 className="text-lg font-semibold text-white">{column.title}</h4>
                <ul className="mt-4 space-y-3 text-sm">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a href="#" className="flex items-start gap-2 transition hover:text-white">
                        <span className="text-[#83c89f]">
                          <FooterIcon name={link.icon} />
                        </span>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h4 className="text-lg font-semibold uppercase tracking-wide text-[#83c89f]">Nội thất Bích Hường</h4>
              <p className="mt-4 text-sm leading-7">
                • Chuyên sản xuất - Kinh doanh sản phẩm nội thất gỗ tự nhiên:
                <br />• Nội thất phòng ngủ • Nội thất phòng khách • Nội thất phòng ăn • Sofa phòng khách • Thi công - Thiết kế công trình nội thất
              </p>
            </div>
            <div className="lg:col-span-7">
              <h4 className="text-lg font-semibold text-white">Phương thức thanh toán</h4>
              <p className="mt-4 text-sm leading-7">Đang cập nhật</p>
            </div>
          </div>
          <div className="mt-10 overflow-hidden rounded-[10px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.0966!2d105.612697!3d21.2370135!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3134fbdf60993271%3A0xea937b80cb39eb85!2zxJDhu5MgZ-G7lyBu4buZaSB0aOG6pXQgQsOtY2ggSMaw4budbmc!5e0!3m2!1svi!2s!4v1766000000000!5m2!1svi!2s"
              title="Bản đồ Đồ gỗ nội thất Bích Hường"
              className="h-[250px] w-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>

        <div className="border-t border-white/10 px-4 py-5 text-center text-sm sm:px-6 lg:px-8">
          <p>© 2026 Nội thất Bích Hường. Bảo lưu mọi quyền.</p>
        </div>
      </footer>
    </main>
  );
}