import { NextRequest, NextResponse } from "next/server";

import { getSessionAccount, SESSION_COOKIE } from "./session";

export async function verifyAdmin(request: NextRequest) {
  const account = await getSessionAccount(request.cookies.get(SESSION_COOKIE)?.value);

  if (!account) {
    return NextResponse.json(
      { error: "Phiên đăng nhập không hợp lệ hoặc đã hết hạn. Vui lòng đăng nhập lại." },
      { status: 401 },
    );
  }

  return null;
}