"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

import type { Category, CategoryInput } from "@/lib/types/category";
import { slugify, type Product } from "@/lib/types/product";

const emptyForm: CategoryInput = {
  name: "",
  slug: "",
  image: "",
  tagline: "",
  description: "",
};

const jsonHeaders = { "Content-Type": "application/json" };

const inputClass =
  "mt-2 w-full rounded-2xl border border-[#17231d]/12 bg-[#f8faf5] px-4 py-3 outline-none focus:ring-2 focus:ring-[#2f6f4e]/30 dark:border-white/10 dark:bg-[#101713]";

export default function CategoryManager() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState<CategoryInput>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const counts = new Map<string, number>();
  for (const product of products) {
    counts.set(product.category, (counts.get(product.category) ?? 0) + 1);
  }

  const loadData = useCallback(async () => {
    try {
      const [categoryResponse, productResponse] = await Promise.all([
        fetch("/api/categories", { cache: "no-store" }),
        fetch("/api/products", { cache: "no-store" }),
      ]);
      const [categoryData, productData] = await Promise.all([categoryResponse.json(), productResponse.json()]);

      if (!categoryResponse.ok) {
        throw new Error(categoryData.error ?? "Không thể tải danh mục.");
      }
      if (!productResponse.ok) {
        throw new Error(productData.error ?? "Không thể tải sản phẩm.");
      }

      setCategories(categoryData);
      setProducts(productData);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Không thể tải danh mục.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void (async () => {
      await loadData();
    })();
  }, [loadData]);

  function updateField<K extends keyof CategoryInput>(key: K, value: CategoryInput[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function openCreateForm() {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
    setMessage("");
    setError("");
  }

  function openEditForm(category: Category) {
    setEditingId(category.id);
    setForm({
      name: category.name,
      slug: category.slug,
      image: category.image,
      tagline: category.tagline,
      description: category.description,
    });
    setShowForm(true);
    setMessage("");
    setError("");
  }

  function closeForm() {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  }

  async function handleUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? "Không thể tải ảnh lên.");
      }

      updateField("image", data.url);
      setMessage("Đã tải ảnh minh họa lên.");
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Không thể tải ảnh lên.");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    const payload: CategoryInput = {
      ...form,
      name: form.name.trim(),
      slug: form.slug?.trim() || slugify(form.name),
      image: form.image.trim(),
      tagline: form.tagline.trim(),
      description: form.description.trim(),
    };

    try {
      const response = await fetch(editingId ? `/api/categories/${editingId}` : "/api/categories", {
        method: editingId ? "PUT" : "POST",
        headers: jsonHeaders,
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? "Không thể lưu danh mục.");
      }

      setMessage(
        editingId
          ? `Đã cập nhật danh mục "${data.name}". Sản phẩm thuộc danh mục cũng được đổi tên theo.`
          : `Đã thêm danh mục "${data.name}".`,
      );
      closeForm();
      await loadData();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Không thể lưu danh mục.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(category: Category) {
    const confirmed = window.confirm(`Xóa danh mục "${category.name}"?`);
    if (!confirmed) return;

    setMessage("");
    setError("");

    try {
      const response = await fetch(`/api/categories/${category.id}`, { method: "DELETE" });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? "Không thể xóa danh mục.");
      }

      setMessage(`Đã xóa danh mục "${category.name}".`);
      if (editingId === category.id) closeForm();
      await loadData();
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Không thể xóa danh mục.");
    }
  }

  return (
    <section>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#2f6f4e] dark:text-[#83c89f]">
            Danh mục
          </p>
          <h1 className="mt-2 text-4xl font-semibold tracking-[-0.04em]">Quản lý danh mục sản phẩm</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#526158] dark:text-[#bdc9bf]">
            Tên và ảnh minh họa hiển thị ở khối &quot;Mua theo nhu cầu trong nhà&quot; trên trang chủ. Đổi tên danh mục sẽ
            đổi tên nhóm của các sản phẩm thuộc danh mục đó.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateForm}
          className="rounded-full bg-[#2f6f4e] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#265b40]"
        >
          Thêm danh mục
        </button>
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

      {showForm ? (
        <form
          onSubmit={handleSubmit}
          className="mt-8 grid gap-5 rounded-[28px] border border-[#17231d]/10 bg-white p-6 shadow-[0_18px_48px_rgba(23,35,29,0.07)] dark:border-white/10 dark:bg-[#1b251f] lg:grid-cols-2"
        >
          <div className="space-y-4">
            <label className="block text-sm font-medium">
              Tên danh mục *
              <input
                value={form.name}
                onChange={(event) => updateField("name", event.target.value)}
                placeholder="Ví dụ: Kệ tivi"
                className={inputClass}
                required
              />
            </label>
            <label className="block text-sm font-medium">
              Slug (URL)
              <input
                value={form.slug}
                onChange={(event) => updateField("slug", event.target.value)}
                placeholder={slugify(form.name || "ten-danh-muc")}
                className={inputClass}
              />
            </label>
            <label className="block text-sm font-medium">
              Mô tả ngắn dưới tên
              <input
                value={form.tagline}
                onChange={(event) => updateField("tagline", event.target.value)}
                placeholder="Ví dụ: Kệ gỗ trưng sách và đồ"
                className={inputClass}
              />
            </label>
            <label className="block text-sm font-medium">
              Mô tả dài (ô ảnh lớn trên trang chủ)
              <textarea
                value={form.description}
                onChange={(event) => updateField("description", event.target.value)}
                rows={3}
                placeholder="Một câu mô tả chất liệu, công dụng hoặc cảm giác sử dụng."
                className={inputClass}
              />
            </label>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium">Ảnh minh họa *</p>
              <div className="mt-3 flex items-center gap-4">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-[#2f6f4e]/20 bg-[#dfe8de] dark:border-[#83c89f]/30 dark:bg-[#101713]">
                  {form.image.trim() ? (
                    <Image src={form.image.trim()} alt="Ảnh minh họa danh mục" fill className="object-cover" />
                  ) : null}
                </div>
                <div className="min-w-0 flex-1">
                  <input
                    value={form.image}
                    onChange={(event) => updateField("image", event.target.value)}
                    placeholder="https://... hoặc /images/..."
                    className="w-full rounded-xl border border-[#17231d]/12 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#2f6f4e]/30 dark:border-white/10 dark:bg-[#101713]"
                    required
                  />
                  <p className="mt-1.5 text-xs text-[#526158] dark:text-[#bdc9bf]">
                    Ảnh vuông hiển thị tròn như trên trang chủ; nên chọn ảnh rõ món đồ chính.
                  </p>
                </div>
              </div>
            </div>
            <label className="block text-sm font-medium">
              Tải ảnh lên
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleUpload}
                className="mt-2 block w-full text-sm"
              />
              {uploading ? <span className="mt-2 block text-sm text-[#526158]">Đang tải ảnh...</span> : null}
            </label>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="submit"
                disabled={saving || uploading}
                className="rounded-full bg-[#2f6f4e] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#265b40] disabled:opacity-60"
              >
                {saving ? "Đang lưu..." : editingId ? "Cập nhật danh mục" : "Thêm danh mục"}
              </button>
              <button
                type="button"
                onClick={closeForm}
                className="rounded-full border border-[#17231d]/14 px-5 py-3 text-sm font-semibold dark:border-white/16"
              >
                Hủy
              </button>
            </div>
          </div>
        </form>
      ) : null}

      <div className="mt-8 overflow-hidden rounded-[28px] border border-[#17231d]/10 bg-white shadow-[0_18px_48px_rgba(23,35,29,0.07)] dark:border-white/10 dark:bg-[#1b251f]">
        {loading ? (
          <p className="p-6 text-sm text-[#526158] dark:text-[#bdc9bf]">Đang tải danh sách...</p>
        ) : categories.length === 0 ? (
          <p className="p-6 text-sm text-[#526158] dark:text-[#bdc9bf]">
            Chưa có danh mục. Nhấn &quot;Thêm danh mục&quot; để tạo nhóm sản phẩm đầu tiên.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-[#17231d]/10 bg-[#f8faf5] text-[#44534a] dark:border-white/10 dark:bg-[#101713] dark:text-[#c1cec2]">
                <tr>
                  <th className="px-4 py-4 font-semibold">Ảnh</th>
                  <th className="px-4 py-4 font-semibold">Tên</th>
                  <th className="px-4 py-4 font-semibold">Mô tả ngắn</th>
                  <th className="px-4 py-4 font-semibold">Sản phẩm</th>
                  <th className="px-4 py-4 font-semibold">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((category) => {
                  const count = counts.get(category.name) ?? 0;

                  return (
                    <tr key={category.id} className="border-b border-[#17231d]/8 dark:border-white/8">
                      <td className="px-4 py-4">
                        <div className="relative h-14 w-14 overflow-hidden rounded-full bg-[#dfe8de] dark:bg-[#101713]">
                          <Image src={category.image} alt={category.name} fill className="object-cover" />
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <p className="font-semibold">{category.name}</p>
                        <p className="mt-1 text-xs text-[#526158] dark:text-[#bdc9bf]">/{category.slug}</p>
                      </td>
                      <td className="px-4 py-4 text-[#526158] dark:text-[#bdc9bf]">{category.tagline || "—"}</td>
                      <td className="px-4 py-4">
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                            count > 0
                              ? "bg-[#2f6f4e]/10 text-[#2f6f4e] dark:bg-[#83c89f]/15 dark:text-[#83c89f]"
                              : "bg-[#17231d]/6 text-[#526158] dark:bg-white/10 dark:text-[#bdc9bf]"
                          }`}
                        >
                          {count} sản phẩm
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => openEditForm(category)}
                            className="rounded-full border border-[#17231d]/14 px-4 py-2 text-xs font-semibold dark:border-white/16"
                          >
                            Sửa
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(category)}
                            disabled={count > 0}
                            title={count > 0 ? "Danh mục còn sản phẩm nên chưa thể xóa" : "Xóa danh mục"}
                            className="rounded-full border border-red-200 px-4 py-2 text-xs font-semibold text-red-600 disabled:cursor-not-allowed disabled:opacity-40 dark:border-red-900/50 dark:text-red-300"
                          >
                            Xóa
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}