"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { POLICIES, type Policy } from "@/lib/types/policy";

import RichTextEditor from "./RichTextEditor";

export default function PolicyManager({ initialPolicies }: { initialPolicies: Policy[] }) {
  const [slug, setSlug] = useState<string>(POLICIES[0].slug);
  const [policies, setPolicies] = useState(initialPolicies);
  const [content, setContent] = useState("");
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Cảnh báo khi đóng hoặc tải lại trang lúc chưa lưu.
  useEffect(() => {
    if (!dirty) return;

    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function selectPolicy(nextSlug: string) {
    if (nextSlug === slug) return;
    if (dirty && !window.confirm("Nội dung chưa lưu sẽ bị mất. Chuyển sang trang khác?")) return;

    setSlug(nextSlug);
    setDirty(false);
    setMessage("");
    setError("");
  }

  async function handleSave() {
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const response = await fetch(`/api/policies/${slug}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? "Không thể lưu nội dung chính sách.");
      }

      setPolicies((current) => current.map((item) => (item.slug === data.slug ? data : item)));
      setDirty(false);
      setMessage(`Đã lưu "${data.title}".`);
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Không thể lưu nội dung chính sách.");
    } finally {
      setSaving(false);
    }
  }

  const policy = policies.find((item) => item.slug === slug);

  return (
    <section>
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#2f6f4e] dark:text-[#83c89f]">
        Chính sách
      </p>
      <h1 className="mt-2 text-4xl font-semibold tracking-[-0.04em]">Quản lý trang chính sách</h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-[#526158] dark:text-[#bdc9bf]">
        Chọn một trang, soạn nội dung rồi nhấn &quot;Lưu thay đổi&quot;. Khách hàng mở trang này từ liên kết ở cuối
        trang chủ.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {POLICIES.map((item) => (
          <button
            key={item.slug}
            type="button"
            onClick={() => selectPolicy(item.slug)}
            aria-pressed={item.slug === slug}
            disabled={saving}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              item.slug === slug
                ? "bg-[#2f6f4e] text-white"
                : "border border-[#17231d]/14 bg-white hover:bg-[#e8efe6] dark:border-white/16 dark:bg-transparent dark:hover:bg-white/10"
            }`}
          >
            {item.title}
          </button>
        ))}
      </div>

      {message ? (
        <p className="mt-6 rounded-2xl bg-[#e8efe6] px-4 py-3 text-sm font-medium text-[#2f6f4e] dark:bg-[#141d18] dark:text-[#83c89f]">
          {message}
        </p>
      ) : null}
      {error ? (
        <p className="mt-6 rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:bg-red-950/40 dark:text-red-300">
          {error}
        </p>
      ) : null}

      <div className="mt-6 rounded-[28px] border border-[#17231d]/10 bg-white shadow-[0_18px_48px_rgba(23,35,29,0.07)] dark:border-white/10 dark:bg-[#1b251f] [&_[role=toolbar]]:rounded-t-[28px]">
        <RichTextEditor
          key={slug}
          initialContent={policy?.content ?? ""}
          onChange={(html) => {
            setContent(html);
            setDirty(true);
            setMessage("");
          }}
        />
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleSave}
          disabled={!dirty || saving}
          className="rounded-full bg-[#2f6f4e] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#265b40] disabled:opacity-60"
        >
          {saving ? "Đang lưu..." : "Lưu thay đổi"}
        </button>
        <Link
          href={`/chinh-sach/${slug}`}
          target="_blank"
          className="rounded-full border border-[#17231d]/14 px-5 py-3 text-sm font-semibold dark:border-white/16"
        >
          Xem trang
        </Link>
        {dirty ? <span className="text-sm text-[#526158] dark:text-[#bdc9bf]">Có thay đổi chưa lưu</span> : null}
      </div>
    </section>
  );
}
