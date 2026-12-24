// Địa chỉ công khai của website, dùng cho canonical, Open Graph, sitemap và robots.
// Đặt NEXT_PUBLIC_SITE_URL khi có tên miền riêng; trên Vercel sẽ tự lấy domain production.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/+$/, "");

// Thông tin cửa hàng (trùng với nội dung ở chân trang).
export const SITE = {
  name: "Nội thất Bích Hường",
  phoneDisplay: "0976.992.806",
  phoneHref: "tel:0976992806",
  phoneInternational: "+84976992806",
  zaloHref: "https://zalo.me/0976992806",
  street: "TDP Hồng Hồ",
  locality: "xã Xuân Lãng",
  region: "Phú Thọ",
} as const;
