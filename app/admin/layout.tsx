import Link from "next/link";
import { cookies } from "next/headers";

import { getSessionAccount, SESSION_COOKIE } from "@/lib/auth/session";

import AdminShell from "./AdminShell";

export const metadata = {
  title: "Admin | nội thất Bích Hường",
  description: "Quản lý sản phẩm nội thất gỗ",
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const account = await getSessionAccount(cookieStore.get(SESSION_COOKIE)?.value);

  return (
    <main className="min-h-[100dvh] bg-[#f4f7f2] text-[#17231d] dark:bg-[#101713] dark:text-[#edf4ed]">
      <header className="border-b border-[#17231d]/10 bg-[#f4f7f2]/90 dark:border-white/10 dark:bg-[#101713]/88">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="text-lg font-semibold tracking-tight">
            Nội thất Bích Hường Admin
          </Link>
          <Link
            href="/"
            className="rounded-full border border-[#17231d]/14 px-5 py-2.5 text-sm font-semibold transition hover:bg-white dark:border-white/16 dark:hover:bg-white/10"
          >
            Về trang chủ
          </Link>
        </nav>
      </header>
      <AdminShell initialAuthenticated={Boolean(account)} initialUsername={account?.username ?? ""}>
        {children}
      </AdminShell>
    </main>
  );
}
