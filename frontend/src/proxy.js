import { NextResponse } from "next/server";

function proxy(request) {
  const token = request.cookies.get("securetodo")?.value;

  const pathname = request.nextUrl.pathname;

  const protectedRoutes = ["/profile", "/"];

  const isProtected = protectedRoutes.includes(pathname);

  if (isProtected && !token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

// ✅ Next.js expects this export
export default proxy;

export const config = {
  matcher: ["/profile", "/"],
};
