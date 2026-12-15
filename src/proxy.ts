import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { envConfig } from "./actions/envConfig";
import { verifySession } from "./lib/session";

function clearAuthCookies(response: NextResponse, request: NextRequest) {
  const host = request.headers.get("host") || request.nextUrl.hostname;
  const isLocalhost =
    host.includes("localhost") || host.startsWith("127.0.0.1");
  const cookieDomain = isLocalhost ? undefined : envConfig.domain;

  const clearOptions = {
    path: "/",
    ...(cookieDomain ? { domain: cookieDomain } : {}),
    maxAge: 0,
    httpOnly: true,
    secure: !isLocalhost,
    sameSite: "lax" as const,
  };

  response.cookies.set("authToken", "", clearOptions);
  response.cookies.set("userName", "", clearOptions);
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("authToken")?.value;
  const session = await verifySession(token);

  if (pathname === "/") {
    if (!session) {
      const loginRes = NextResponse.redirect(
        new URL(envConfig.login, request.url),
      );
      if (token) clearAuthCookies(loginRes, request);
      return loginRes;
    }
    return NextResponse.next();
  }

  const isAuthorizedAdmin = Boolean(session);

  if (!isAuthorizedAdmin) {
    const notFoundResponse = NextResponse.rewrite(
      new URL("/__404__", request.url),
      { status: 404 },
    );

    if (token && !session) {
      clearAuthCookies(notFoundResponse, request);
    }

    return notFoundResponse;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/create/:path*", "/inventory/:path*", "/sell/:path*"],
};
//IO
