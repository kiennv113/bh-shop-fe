import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/lib/db";
import { verifyPassword } from "@/lib/auth/password";
import { createSession, SESSION_COOKIE, sessionCookieOptions } from "@/lib/auth/session";

export async function POST(request: NextRequest) {
  const body = (await request.json()) as { username?: string; password?: string };
  const username = body.username?.trim().toLowerCase();
  const password = body.password;

  if (!username || !password) {
    return NextResponse.json(
      { error: "Vui lòng nhập tên đăng nhập và mật khẩu." },
      { status: 400 },
    );
  }

  const account = await prisma.account.findUnique({ where: { username } });

  if (!account || !(await verifyPassword(password, account.passwordHash))) {
    return NextResponse.json(
      { error: "Tên đăng nhập hoặc mật khẩu không đúng." },
      { status: 401 },
    );
  }

  const token = await createSession(account.id);
  const response = NextResponse.json({ success: true, username: account.username });
  response.cookies.set(SESSION_COOKIE, token, sessionCookieOptions);

  return response;
}