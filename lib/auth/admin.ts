import { NextRequest, NextResponse } from "next/server";

export function verifyAdmin(request: NextRequest) {
  const password = process.env.ADMIN_PASSWORD;

  if (!password) {
    return NextResponse.json(
      { error: "Chưa cấu hình ADMIN_PASSWORD trên server." },
      { status: 500 },
    );
  }

  const provided = request.headers.get("x-admin-password");

  if (provided !== password) {
    return NextResponse.json({ error: "Mật khẩu admin không đúng." }, { status: 401 });
  }

  return null;
}
