import type { MetadataRoute } from "next";

import { getAllPolicies } from "@/lib/policies";
import { getAllProducts } from "@/lib/products";
import { SITE_URL } from "@/lib/site";

// Đọc database lúc có request để sản phẩm mới xuất hiện ngay.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, policies] = await Promise.all([getAllProducts(), getAllPolicies()]);

  return [
    { url: `${SITE_URL}/` },
    ...products.map((product) => ({
      url: `${SITE_URL}/products/${product.slug}`,
      lastModified: product.updatedAt,
    })),
    // Bỏ qua trang chính sách chưa có nội dung.
    ...policies
      .filter((policy) => policy.content)
      .map((policy) => ({
        url: `${SITE_URL}/chinh-sach/${policy.slug}`,
        lastModified: policy.updatedAt ?? undefined,
      })),
  ];
}
