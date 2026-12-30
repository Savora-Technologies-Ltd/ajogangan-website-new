import { NextResponse, type NextRequest } from "next/server";
import { isOpen } from "@/lib/launch";

/** Until the launch every page shows the countdown at its own address. It is checked on each visit, so the site opens by itself. */
export function proxy(request: NextRequest) {
  if (request.method !== "GET" && request.method !== "HEAD") return NextResponse.next(); // forms and visit counts
  const countdown = request.nextUrl.pathname.startsWith("/countdown");
  if (isOpen()) return countdown ? NextResponse.redirect(new URL("/", request.url), 307) : NextResponse.next();
  const response = NextResponse.rewrite(new URL("/countdown/", request.url));
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

// Left open: files, forms, Vercel's own addresses, the store redirect behind printed links, and the legal pages the forms point to.
export const config = { matcher: "/((?!_next/|_vercel/|api/|download|privacy-policy|terms-conditions|.*\\..*).*)" };
