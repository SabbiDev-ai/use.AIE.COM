import { NextRequest, NextResponse } from "next/server";

const protectedUserRoutes = ["/profile", "/orders", "/wishlist", "/checkout"];
const protectedHostRoutes = ["/host/dashboard", "/host/profile", "/host/settings"];
const publicLoginRoutes = ["/login", "/register", "/forgot-password", "/reset-password", "/host/login"];

const getSession = (req: NextRequest) => {
  const cookie = req.cookies.get("aipai_auth_session");
  if (!cookie) return null;
  try {
    return JSON.parse(cookie.value);
  } catch {
    return null;
  }
};

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const session = getSession(req);
  const role = session?.role;

  if (protectedHostRoutes.some((route) => pathname.startsWith(route))) {
    if (!session || role !== "host") {
      const url = req.nextUrl.clone();
      url.pathname = "/host/login";
      return NextResponse.redirect(url);
    }
  }

  if (protectedUserRoutes.some((route) => pathname.startsWith(route))) {
    if (!session || role !== "user") {
      const url = req.nextUrl.clone();
      url.pathname = "/login";
      return NextResponse.redirect(url);
    }
  }

  if (publicLoginRoutes.some((route) => pathname.startsWith(route)) && session) {
    const url = req.nextUrl.clone();
    url.pathname = role === "host" ? "/host/dashboard" : "/profile";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/profile",
    "/orders",
    "/wishlist",
    "/checkout",
    "/host/:path*",
    "/login",
    "/register",
    "/forgot-password",
    "/reset-password",
  ],
};
