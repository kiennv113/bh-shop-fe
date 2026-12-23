import Link from "next/link";

import { POLICIES } from "@/lib/types/policy";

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

const footerColumns: { title: string; links: { label: string; icon: keyof typeof footerIcons; href?: string }[] }[] = [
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
      ...POLICIES.map((policy) => ({
        label: policy.title,
        icon: "chevron" as const,
        href: `/chinh-sach/${policy.slug}`,
      })),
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

export default function SiteFooter() {
  return (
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
                    <Link href={link.href ?? "#"} className="flex items-start gap-2 transition hover:text-white">
                      <span className="text-[#83c89f]">
                        <FooterIcon name={link.icon} />
                      </span>
                      {link.label}
                    </Link>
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
  );
}
