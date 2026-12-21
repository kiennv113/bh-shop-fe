import { NextRequest, NextResponse } from "next/server";

import { verifyAdmin } from "@/lib/auth/admin";
import { CategoryRuleError, deleteCategory, updateCategory } from "@/lib/categories";
import type { CategoryInput } from "@/lib/types/category";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PUT(request: NextRequest, context: RouteContext) {
  const authError = await verifyAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await context.params;
    const body = (await request.json()) as CategoryInput;

    if (!body.name?.trim() || !body.image?.trim()) {
      return NextResponse.json(
        { error: "Tên danh mục và ảnh minh họa là bắt buộc." },
        { status: 400 },
      );
    }

    const category = await updateCategory(id, body);
    return NextResponse.json(category);
  } catch (error) {
    if (error instanceof CategoryRuleError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    console.error("PUT /api/categories/[id] failed:", error);
    return NextResponse.json({ error: "Không thể cập nhật danh mục." }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const authError = await verifyAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await context.params;
    await deleteCategory(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof CategoryRuleError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    console.error("DELETE /api/categories/[id] failed:", error);
    return NextResponse.json({ error: "Không thể xóa danh mục." }, { status: 500 });
  }
}