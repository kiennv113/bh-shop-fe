import { NextRequest, NextResponse } from "next/server";

import { verifyAdmin } from "@/lib/auth/admin";
import { deleteProduct, getProductById, updateProduct } from "@/lib/products";
import { normalizeImages, type ProductInput } from "@/lib/types/product";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const product = await getProductById(id);

    if (!product) {
      return NextResponse.json({ error: "Không tìm thấy sản phẩm." }, { status: 404 });
    }

    return NextResponse.json(product);
  } catch (error) {
    console.error("GET /api/products/[id] failed:", error);
    return NextResponse.json({ error: "Không thể tải sản phẩm." }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const authError = await verifyAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await context.params;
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

    const product = await updateProduct(id, body);
    return NextResponse.json(product);
  } catch (error) {
    console.error("PUT /api/products/[id] failed:", error);
    return NextResponse.json({ error: "Không thể cập nhật sản phẩm." }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const authError = await verifyAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await context.params;
    await deleteProduct(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/products/[id] failed:", error);
    return NextResponse.json({ error: "Không thể xóa sản phẩm." }, { status: 500 });
  }
}
