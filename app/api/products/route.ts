import { NextRequest, NextResponse } from "next/server";

import { verifyAdmin } from "@/lib/auth/admin";
import { createProduct, getAllProducts } from "@/lib/products";
import { normalizeImages, type ProductInput } from "@/lib/types/product";

export async function GET() {
  try {
    const products = await getAllProducts();
    return NextResponse.json(products);
  } catch (error) {
    console.error("GET /api/products failed:", error);
    return NextResponse.json({ error: "Không thể tải danh sách sản phẩm." }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const authError = await verifyAdmin(request);
  if (authError) return authError;

  try {
    const body = (await request.json()) as ProductInput;

    if (
      !body.name?.trim() ||
      !body.price?.trim() ||
      !Array.isArray(body.images) ||
      normalizeImages(body.images).length === 0
    ) {
      return NextResponse.json(
        { error: "Tên, giá và ít nhất một ảnh sản phẩm là bắt buộc." },
        { status: 400 },
      );
    }

    const product = await createProduct(body);
    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error("POST /api/products failed:", error);
    return NextResponse.json({ error: "Không thể tạo sản phẩm." }, { status: 500 });
  }
}
