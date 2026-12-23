"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

type AdminShellProps = {
  children: React.ReactNode;
  initialAuthenticated: boolean;
  initialUsername: string;
};

const navItems = [
  { href: "/admin/products", label: "Mặt hàng gỗ" },
  { href: "/admin/categories", label: "Danh mục sản phẩm" },
  { href: "/admin/policies", label: "Chính sách" },
];

export default function AdminShell({ children, initialAuthenticated, initialUsername }: AdminShellProps) {
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState(initialAuthenticated);
  const [username, setUsername] = useState(initialUsername);
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoginError("");

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: loginUsername, password: loginPassword }),
    });

    if (!response.ok) {
      const data = await response.json().catch(() => null);
      setLoginError(data?.error ?? "Không thể đăng nhập.");
      return;
    }

    setIsAuthenticated(true);
    setUsername(loginUsername);
    setLoginUsername("");
    setLoginPassword("");
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setIsAuthenticated(false);
    setUsername("");
  }

  if (!isAuthenticated) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4">
        <div className="rounded-[28px] border border-[#17231d]/10 bg-white p-8 shadow-[0_18px_48px_rgba(23,35,29,0.08)] dark:border-white/10 dark:bg-[#1b251f]">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#2f6f4e] dark:text-[#83c89f]">
            Admin
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em]">Quản lý sản phẩm</h1>
          <p className="mt-3 text-sm leading-6 text-[#526158] dark:text-[#bdc9bf]">
            Đăng nhập để thêm, sửa và xóa mặt hàng nội thất gỗ.
          </p>
          <form className="mt-6 space-y-4" onSubmit={handleLogin}>
            <label className="block text-sm font-medium">
              Tên đăng nhập
              <input
                value={loginUsername}
                onChange={(event) => setLoginUsername(event.target.value)}
                className="mt-2 w-full rounded-2xl border border-[#17231d]/12 bg-[#f8faf5] px-4 py-3 outline-none ring-[#2f6f4e]/30 focus:ring-2 dark:border-white/10 dark:bg-[#101713]"
                placeholder="Nhập tên đăng nhập"
                autoComplete="username"
                required
              />
            </label>
            <label className="block text-sm font-medium">
              Mật khẩu
              <input
                type="password"
                value={loginPassword}
                onChange={(event) => setLoginPassword(event.target.value)}
                className="mt-2 w-full rounded-2xl border border-[#17231d]/12 bg-[#f8faf5] px-4 py-3 outline-none ring-[#2f6f4e]/30 focus:ring-2 dark:border-white/10 dark:bg-[#101713]"
                placeholder="Nhập mật khẩu"
                autoComplete="current-password"
                required
              />
            </label>
            {loginError ? <p className="text-sm text-red-600">{loginError}</p> : null}
            <button
              type="submit"
              className="w-full rounded-full bg-[#2f6f4e] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#265b40]"
            >
              Đăng nhập
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:flex-row lg:items-start lg:px-8">
      <aside className="shrink-0 rounded-[28px] border border-[#17231d]/10 bg-white p-4 shadow-[0_18px_48px_rgba(23,35,29,0.07)] lg:sticky lg:top-6 lg:w-64 dark:border-white/10 dark:bg-[#1b251f]">
        <p className="px-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#2f6f4e] dark:text-[#83c89f]">
          Quản lý
        </p>
        <nav aria-label="Menu quản trị" className="mt-3 flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                  isActive ? "bg-[#2f6f4e] text-white" : "hover:bg-[#e8efe6] dark:hover:bg-white/10"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-4 border-t border-[#17231d]/10 pt-4 dark:border-white/10">
          {username ? (
            <p className="mb-3 break-words px-3 text-sm text-[#526158] dark:text-[#bdc9bf]">
              Đang đăng nhập: {username}
            </p>
          ) : null}
          <button
            type="button"
            onClick={handleLogout}
            className="w-full rounded-full border border-red-200 px-5 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 dark:border-red-900/50 dark:text-red-300 dark:hover:bg-red-950/40"
          >
            Đăng xuất
          </button>
        </div>
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
