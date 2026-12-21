import { NextRequest, NextResponse } from "next/server";

import { verifyAdmin } from "@/lib/auth/admin";
import { CategoryRuleError, createCategory, getAllCategories } from "@/lib/categories";
import type { CategoryInput } from "@/lib/types/category";

export async function GET() {
  try {
    const categories = await getAllCategories();
    return NextResponse.json(categories);
  } catch (error) {
    console.error("GET /api/categories failed:", error);
    return NextResponse.json({ error: "Không thể tải danh sách danh mục." }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const authError = await verifyAdmin(request);
  if (authError) return authError;

  try {
    const body = (await request.json()) as CategoryInput;

    if (!body.name?.trim() || !body.image?.trim()) {
      return NextResponse.json(
        { error: "Tên danh mục và ảnh minh họa là bắt buộc." },
        { status: 400 },
      );
    }

    const category = await createCategory(body);
    return NextResponse.json(category, { status: 201 });
  } catch (error) {
    if (error instanceof CategoryRuleError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    console.error("POST /api/categories failed:", error);
    return NextResponse.json({ error: "Không thể tạo danh mục." }, { status: 500 });
  }
}