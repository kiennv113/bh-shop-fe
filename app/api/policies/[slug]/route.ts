import { NextRequest, NextResponse } from "next/server";

import { verifyAdmin } from "@/lib/auth/admin";
import { savePolicy } from "@/lib/policies";
import { findPolicy } from "@/lib/types/policy";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

const notFoundResponse = () => NextResponse.json({ error: "Không tìm thấy trang chính sách." }, { status: 404 });

export async function PUT(request: NextRequest, context: RouteContext) {
  const authError = await verifyAdmin(request);
  if (authError) return authError;

  const { slug } = await context.params;
  const info = findPolicy(slug);
  if (!info) return notFoundResponse();

  try {
    const body = (await request.json()) as { content?: unknown };

    if (typeof body.content !== "string") {
      return NextResponse.json({ error: "Nội dung không hợp lệ." }, { status: 400 });
    }

    return NextResponse.json(await savePolicy(info, body.content));
  } catch (error) {
    console.error("PUT /api/policies/[slug] failed:", error);
    return NextResponse.json({ error: "Không thể lưu nội dung chính sách." }, { status: 500 });
  }
}
