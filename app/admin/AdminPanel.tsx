"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

import { slugify, type Product, type ProductInput } from "@/lib/types/product";
import type { Category } from "@/lib/types/category";

import CategoryManager from "./CategoryManager";

const emptyForm: ProductInput = {
  name: "",
  slug: "",
  price: "",
  note: "",
  images: [""],
  category: "",
  description: "",
  details: [""],
  dimensions: "",
  material: "",
  care: "",
};

type AdminPanelProps = {
  initialAuthenticated?: boolean;
  username?: string;
};

const jsonHeaders = { "Content-Type": "application/json" };

export default function AdminPanel({ initialAuthenticated = false, username = "" }: AdminPanelProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(initialAuthenticated);
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProductInput>(emptyForm);
  const [showForm, setShowForm] = useState(false);

  const loadProducts = useCallback(async () => {
    try {
      const response = await fetch("/api/products", { cache: "no-store" });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? "Không thể tải sản phẩm.");
      }

      setProducts(data);
      setLoading(false);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Không thể tải sản phẩm.");
      setLoading(false);
    }
  }, []);

  const loadCategories = useCallback(async () => {
    try {
      const response = await fetch("/api/categories", { cache: "no-store" });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? "Không thể tải danh mục.");
      }

      setCategories(data);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Không thể tải danh mục.");
    }
  }, []);

  useEffect(() => {
    if (!isAuthenticated) return;
    void (async () => {
      await loadProducts();
      await loadCategories();
    })();
  }, [isAuthenticated, loadProducts, loadCategories]);

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoginError("");

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: jsonHeaders,
      body: JSON.stringify({ username: loginUsername, password: loginPassword }),
    });

    if (!response.ok) {
      const data = await response.json().catch(() => null);
      setLoginError(data?.error ?? "Không thể đăng nhập.");
      return;
    }

    setIsAuthenticated(true);
    setLoginUsername("");
    setLoginPassword("");
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setIsAuthenticated(false);
    setProducts([]);
    setCategories([]);
    setShowForm(false);
    setEditingId(null);
  }

  function openCreateForm() {
    setEditingId(null);
    setForm({ ...emptyForm, category: categories[0]?.name ?? "" });
    setShowForm(true);
    setMessage("");
    setError("");
  }

  function openEditForm(product: Product) {
    setEditingId(product.id);
    setForm({
      name: product.name,
      slug: product.slug,
      price: product.price,
      note: product.note,
      images: product.images.length > 0 ? [...product.images] : [""],
      category: product.category,
      description: product.description,
      details: product.details.length > 0 ? product.details : [""],
      dimensions: product.dimensions,
      material: product.material,
      care: product.care,
    });
    setShowForm(true);
    setMessage("");
    setError("");
  }

  function updateField<K extends keyof ProductInput>(key: K, value: ProductInput[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function updateDetail(index: number, value: string) {
    setForm((current) => {
      const details = [...current.details];
      details[index] = value;
      return { ...current, details };
    });
  }

  function addDetailField() {
    setForm((current) => ({ ...current, details: [...current.details, ""] }));
  }

  function removeDetailField(index: number) {
    setForm((current) => ({
      ...current,
      details: current.details.filter((_, itemIndex) => itemIndex !== index),
    }));
  }

  function updateImage(index: number, value: string) {
    setForm((current) => {
      const images = [...current.images];
      images[index] = value;
      return { ...current, images };
    });
  }

  function addImageField() {
    setForm((current) => ({ ...current, images: [...current.images, ""] }));
  }

  function removeImage(index: number) {
    setForm((current) => {
      const images = current.images.filter((_, itemIndex) => itemIndex !== index);
      return { ...current, images: images.length > 0 ? images : [""] };
    });
  }

  function moveImage(index: number, target: number) {
    setForm((current) => {
      if (target < 0 || target >= current.images.length) return current;
      const images = [...current.images];
      const [item] = images.splice(index, 1);
      images.splice(target, 0, item);
      return { ...current, images };
    });
  }

  async function handleUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    if (files.length === 0) return;

    setUploading(true);
    setError("");

    const uploaded: string[] = [];
    const failures: string[] = [];

    try {
      for (const file of files) {
        const formData = new FormData();
        formData.append("file", file);

        const response = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        const data = await response.json();

        if (!response.ok) {
          failures.push(`${file.name}: ${data.error ?? "không thể tải lên"}`);
          continue;
        }

        uploaded.push(data.url);
      }

      if (uploaded.length > 0) {
        setForm((current) => ({
          ...current,
          images: [...current.images.filter((item) => item.trim()), ...uploaded],
        }));
        setMessage(`Đã tải lên ${uploaded.length} ảnh thành công.`);
      }

      if (failures.length > 0) {
        setError(`Không thể tải ${failures.length} ảnh — ${failures.join("; ")}`);
      }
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

    const payload: ProductInput = {
      ...form,
      slug: form.slug?.trim() || slugify(form.name),
      images: form.images.map((item) => item.trim()).filter(Boolean),
      details: form.details.map((item) => item.trim()).filter(Boolean),
    };

    if (payload.images.length === 0) {
      setError("Sản phẩm cần ít nhất một ảnh.");
      setSaving(false);
      return;
    }

    try {
      const response = await fetch(editingId ? `/api/products/${editingId}` : "/api/products", {
        method: editingId ? "PUT" : "POST",
        headers: jsonHeaders,
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? "Không thể lưu sản phẩm.");
      }

      setMessage(editingId ? "Đã cập nhật sản phẩm." : "Đã thêm sản phẩm mới.");
      setShowForm(false);
      setEditingId(null);
      setForm(emptyForm);
      await loadProducts();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Không thể lưu sản phẩm.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(product: Product) {
    const confirmed = window.confirm(`Xóa sản phẩm "${product.name}"?`);
    if (!confirmed) return;

    setError("");
    setMessage("");

    try {
      const response = await fetch(`/api/products/${product.id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? "Không thể xóa sản phẩm.");
      }

      setMessage(`Đã xóa "${product.name}".`);
      if (editingId === product.id) {
        setShowForm(false);
        setEditingId(null);
        setForm(emptyForm);
      }
      await loadProducts();
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Không thể xóa sản phẩm.");
    }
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
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#2f6f4e] dark:text-[#83c89f]">
            Admin
          </p>
          <h1 className="mt-2 text-4xl font-semibold tracking-[-0.04em]">Quản lý mặt hàng gỗ</h1>
          <p className="mt-2 text-sm text-[#526158] dark:text-[#bdc9bf]">
            {username ? `Đang đăng nhập: ${username}. ` : ""}Dữ liệu được lưu trong cơ sở dữ liệu và hiển thị động trên trang chủ.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-full border border-[#17231d]/14 px-5 py-2.5 text-sm font-semibold transition hover:bg-white dark:border-white/16 dark:hover:bg-white/10"
          >
            Xem website
          </Link>
          <button
            type="button"
            onClick={openCreateForm}
            className="rounded-full bg-[#2f6f4e] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#265b40]"
          >
            Thêm sản phẩm
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-full border border-red-200 px-5 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 dark:border-red-900/50 dark:text-red-300 dark:hover:bg-red-950/40"
          >
            Đăng xuất
          </button>
        </div>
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
              Tên sản phẩm *
              <input
                value={form.name}
                onChange={(event) => updateField("name", event.target.value)}
                className="mt-2 w-full rounded-2xl border border-[#17231d]/12 bg-[#f8faf5] px-4 py-3 outline-none focus:ring-2 focus:ring-[#2f6f4e]/30 dark:border-white/10 dark:bg-[#101713]"
                required
              />
            </label>
            <label className="block text-sm font-medium">
              Slug (URL)
              <input
                value={form.slug}
                onChange={(event) => updateField("slug", event.target.value)}
                placeholder={slugify(form.name || "ten-san-pham")}
                className="mt-2 w-full rounded-2xl border border-[#17231d]/12 bg-[#f8faf5] px-4 py-3 outline-none focus:ring-2 focus:ring-[#2f6f4e]/30 dark:border-white/10 dark:bg-[#101713]"
              />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                Giá *
                <input
                  value={form.price}
                  onChange={(event) => updateField("price", event.target.value)}
                  placeholder="8.900.000đ"
                  className="mt-2 w-full rounded-2xl border border-[#17231d]/12 bg-[#f8faf5] px-4 py-3 outline-none focus:ring-2 focus:ring-[#2f6f4e]/30 dark:border-white/10 dark:bg-[#101713]"
                  required
                />
              </label>
              <label className="block text-sm font-medium">
                Danh mục
                <select
                  value={form.category}
                  onChange={(event) => updateField("category", event.target.value)}
                  className="mt-2 w-full rounded-2xl border border-[#17231d]/12 bg-[#f8faf5] px-4 py-3 outline-none focus:ring-2 focus:ring-[#2f6f4e]/30 dark:border-white/10 dark:bg-[#101713]"
                >
                  {form.category && !categories.some((category) => category.name === form.category) ? (
                    <option value={form.category}>{form.category}</option>
                  ) : null}
                  {categories.length === 0 ? (
                    <option value="">Chưa có danh mục — thêm ở khối bên dưới</option>
                  ) : null}
                  {categories.map((category) => (
                    <option key={category.id} value={category.name}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <label className="block text-sm font-medium">
              Ghi chú ngắn
              <input
                value={form.note}
                onChange={(event) => updateField("note", event.target.value)}
                className="mt-2 w-full rounded-2xl border border-[#17231d]/12 bg-[#f8faf5] px-4 py-3 outline-none focus:ring-2 focus:ring-[#2f6f4e]/30 dark:border-white/10 dark:bg-[#101713]"
              />
            </label>
            <label className="block text-sm font-medium">
              Mô tả
              <textarea
                value={form.description}
                onChange={(event) => updateField("description", event.target.value)}
                rows={4}
                className="mt-2 w-full rounded-2xl border border-[#17231d]/12 bg-[#f8faf5] px-4 py-3 outline-none focus:ring-2 focus:ring-[#2f6f4e]/30 dark:border-white/10 dark:bg-[#101713]"
              />
            </label>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">Ảnh sản phẩm *</p>
                <button
                  type="button"
                  onClick={addImageField}
                  className="text-sm font-semibold text-[#2f6f4e] dark:text-[#83c89f]"
                >
                  + Thêm ảnh
                </button>
              </div>
              <p className="mt-1 text-xs text-[#526158] dark:text-[#bdc9bf]">
                Ảnh đầu tiên là ảnh bìa hiển thị ở trang chủ. Có thể thêm nhiều ảnh cho mỗi sản phẩm.
              </p>
              <div className="mt-3 space-y-2">
                {form.images.map((image, index) => (
                  <div
                    key={`image-${index}`}
                    className="flex gap-2 rounded-2xl border border-[#17231d]/10 bg-[#f8faf5] p-2 dark:border-white/10 dark:bg-[#101713]"
                  >
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#dfe8de] dark:bg-[#1b251f]">
                      {image.trim() ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={image.trim()}
                          alt={`Ảnh sản phẩm ${index + 1}`}
                          className="h-full w-full object-cover"
                        />
                      ) : null}
                      {index === 0 ? (
                        <span className="absolute inset-x-0 bottom-0 bg-[#2f6f4e]/90 py-0.5 text-center text-[10px] font-semibold text-white">
                          Bìa
                        </span>
                      ) : null}
                    </div>
                    <div className="min-w-0 flex-1">
                      <input
                        value={image}
                        onChange={(event) => updateImage(index, event.target.value)}
                        placeholder="https://... hoặc /images/..."
                        className="w-full rounded-xl border border-[#17231d]/12 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#2f6f4e]/30 dark:border-white/10 dark:bg-[#1b251f]"
                        required={index === 0}
                      />
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {index > 0 ? (
                          <button
                            type="button"
                            onClick={() => moveImage(index, 0)}
                            className="rounded-full border border-[#2f6f4e]/30 px-2.5 py-1 text-xs font-semibold text-[#2f6f4e] dark:border-[#83c89f]/40 dark:text-[#83c89f]"
                          >
                            Làm ảnh bìa
                          </button>
                        ) : null}
                        <button
                          type="button"
                          onClick={() => moveImage(index, index - 1)}
                          disabled={index === 0}
                          aria-label={`Chuyển ảnh ${index + 1} lên trước`}
                          className="rounded-full border border-[#17231d]/12 px-2.5 py-1 text-xs font-semibold disabled:opacity-40 dark:border-white/10"
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          onClick={() => moveImage(index, index + 1)}
                          disabled={index === form.images.length - 1}
                          aria-label={`Chuyển ảnh ${index + 1} xuống sau`}
                          className="rounded-full border border-[#17231d]/12 px-2.5 py-1 text-xs font-semibold disabled:opacity-40 dark:border-white/10"
                        >
                          ↓
                        </button>
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="rounded-full border border-red-200 px-2.5 py-1 text-xs font-semibold text-red-600 dark:border-red-900/50 dark:text-red-300"
                        >
                          Xóa
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <label className="block text-sm font-medium">
              Tải ảnh lên (chọn được nhiều ảnh)
              <input
                type="file"
                multiple
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleUpload}
                className="mt-2 block w-full text-sm"
              />
              {uploading ? <span className="mt-2 block text-sm text-[#526158]">Đang tải ảnh...</span> : null}
            </label>
            <label className="block text-sm font-medium">
              Kích thước
              <input
                value={form.dimensions}
                onChange={(event) => updateField("dimensions", event.target.value)}
                className="mt-2 w-full rounded-2xl border border-[#17231d]/12 bg-[#f8faf5] px-4 py-3 outline-none focus:ring-2 focus:ring-[#2f6f4e]/30 dark:border-white/10 dark:bg-[#101713]"
              />
            </label>
            <label className="block text-sm font-medium">
              Chất liệu
              <input
                value={form.material}
                onChange={(event) => updateField("material", event.target.value)}
                className="mt-2 w-full rounded-2xl border border-[#17231d]/12 bg-[#f8faf5] px-4 py-3 outline-none focus:ring-2 focus:ring-[#2f6f4e]/30 dark:border-white/10 dark:bg-[#101713]"
              />
            </label>
            <label className="block text-sm font-medium">
              Hướng dẫn chăm sóc
              <input
                value={form.care}
                onChange={(event) => updateField("care", event.target.value)}
                className="mt-2 w-full rounded-2xl border border-[#17231d]/12 bg-[#f8faf5] px-4 py-3 outline-none focus:ring-2 focus:ring-[#2f6f4e]/30 dark:border-white/10 dark:bg-[#101713]"
              />
            </label>
            <div>
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">Điểm nổi bật</p>
                <button
                  type="button"
                  onClick={addDetailField}
                  className="text-sm font-semibold text-[#2f6f4e] dark:text-[#83c89f]"
                >
                  + Thêm dòng
                </button>
              </div>
              <div className="mt-3 space-y-2">
                {form.details.map((detail, index) => (
                  <div key={`detail-${index}`} className="flex gap-2">
                    <input
                      value={detail}
                      onChange={(event) => updateDetail(index, event.target.value)}
                      className="w-full rounded-2xl border border-[#17231d]/12 bg-[#f8faf5] px-4 py-3 outline-none focus:ring-2 focus:ring-[#2f6f4e]/30 dark:border-white/10 dark:bg-[#101713]"
                    />
                    <button
                      type="button"
                      onClick={() => removeDetailField(index)}
                      className="rounded-2xl border border-[#17231d]/12 px-3 text-sm dark:border-white/10"
                    >
                      Xóa
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="rounded-full bg-[#2f6f4e] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#265b40] disabled:opacity-60"
              >
                {saving ? "Đang lưu..." : editingId ? "Cập nhật" : "Thêm mới"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                  setForm(emptyForm);
                }}
                className="rounded-full border border-[#17231d]/14 px-5 py-3 text-sm font-semibold dark:border-white/16"
              >
                Hủy
              </button>
            </div>
          </div>
        </form>
      ) : null}

      <div className="mt-10 overflow-hidden rounded-[28px] border border-[#17231d]/10 bg-white shadow-[0_18px_48px_rgba(23,35,29,0.07)] dark:border-white/10 dark:bg-[#1b251f]">
        {loading ? (
          <p className="p-6 text-sm text-[#526158] dark:text-[#bdc9bf]">Đang tải danh sách...</p>
        ) : products.length === 0 ? (
          <p className="p-6 text-sm text-[#526158] dark:text-[#bdc9bf]">
            Chưa có sản phẩm. Nhấn &quot;Thêm sản phẩm&quot; để bắt đầu.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-[#17231d]/10 bg-[#f8faf5] text-[#44534a] dark:border-white/10 dark:bg-[#101713] dark:text-[#c1cec2]">
                <tr>
                  <th className="px-4 py-4 font-semibold">Ảnh</th>
                  <th className="px-4 py-4 font-semibold">Tên</th>
                  <th className="px-4 py-4 font-semibold">Danh mục</th>
                  <th className="px-4 py-4 font-semibold">Giá</th>
                  <th className="px-4 py-4 font-semibold">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-b border-[#17231d]/8 dark:border-white/8">
                    <td className="px-4 py-4">
                      <div className="relative h-16 w-16 overflow-hidden rounded-2xl bg-[#dfe8de] dark:bg-[#101713]">
                        <Image src={product.image} alt={product.name} fill className="object-cover" />
                        {product.images.length > 1 ? (
                          <span className="absolute bottom-1 right-1 rounded-full bg-[#17231d]/80 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                            {product.images.length} ảnh
                          </span>
                        ) : null}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <p className="font-semibold">{product.name}</p>
                      <p className="mt-1 text-xs text-[#526158] dark:text-[#bdc9bf]">/{product.slug}</p>
                    </td>
                    <td className="px-4 py-4">{product.category}</td>
                    <td className="px-4 py-4 font-semibold text-[#2f6f4e] dark:text-[#83c89f]">{product.price}</td>
                    <td className="px-4 py-4">
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => openEditForm(product)}
                          className="rounded-full border border-[#17231d]/14 px-4 py-2 text-xs font-semibold dark:border-white/16"
                        >
                          Sửa
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(product)}
                          className="rounded-full border border-red-200 px-4 py-2 text-xs font-semibold text-red-600 dark:border-red-900/50 dark:text-red-300"
                        >
                          Xóa
                        </button>
                        <Link
                          href={`/products/${product.slug}`}
                          className="rounded-full border border-[#2f6f4e]/30 px-4 py-2 text-xs font-semibold text-[#2f6f4e] dark:border-[#83c89f]/40 dark:text-[#83c89f]"
                        >
                          Xem
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <CategoryManager
        categories={categories}
        products={products}
        onChanged={async () => {
          await Promise.all([loadCategories(), loadProducts()]);
        }}
      />
    </div>
  );
}
