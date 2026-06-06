import { NextRequest, NextResponse } from "next/server";

const PROTECTED = ["/feed", "/write", "/profile/edit"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isProtected = PROTECTED.some((p) => pathname.startsWith(p));
  if (!isProtected) return NextResponse.next();
  // Middleware runs server-side so can't read localStorage.
  // Real protection happens in the page useEffect redirects.
  return NextResponse.next();
}

export const config = { matcher: ["/feed/:path*", "/write/:path*", "/profile/edit/:path*"] };
