import type { Metadata } from "next";
import { Be_Vietnam_Pro, Geist_Mono } from "next/font/google";

import { SITE, SITE_URL } from "@/lib/site";

import "./globals.css";

// Be Vietnam Pro có đủ bộ chữ tiếng Việt, dấu không bị thay bằng font dự phòng.
const beVietnam = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE.name,
  title: "Nội thất Bích Hường | Nội thất gỗ tự nhiên",
  description:
    "Nội thất Bích Hường chuyên sản xuất giường tủ, bàn ghế, đồ trang trí nội thất và nhận làm công trình theo yêu cầu.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${beVietnam.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
