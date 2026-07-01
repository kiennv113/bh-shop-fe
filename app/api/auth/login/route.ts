import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const password = process.env.ADMIN_PASSWORD;

  if (!password) {
    return NextResponse.json(
      { error: "Chưa cấu hình ADMIN_PASSWORD trên server." },
      { status: 500 },
    );
  }

  const body = (await request.json()) as { password?: string };
  const provided = body.password?.trim();

  if (provided !== password) {
    return NextResponse.json({ error: "Mật khẩu admin không đúng." }, { status: 401 });
  }

  return NextResponse.json({ success: true });
}
