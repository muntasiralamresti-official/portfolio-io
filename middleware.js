import { NextResponse } from "next/server";
import { verifyAdminToken } from "@/lib/auth";

export async function middleware(request) {
  const path = request.nextUrl.pathname;

  const isAdminPage = path.startsWith("/admin") && path !== "/admin/login";
  const isAdminApi = path.startsWith("/api/admin");

  if (isAdminPage || isAdminApi) {
    const token = request.cookies.get("admin_token")?.value;
    const payload = await verifyAdminToken(token);

    if (!payload) {
      if (isAdminApi) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
