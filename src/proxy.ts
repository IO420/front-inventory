import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";
import { envConfig } from "./actions/envConfig";

const secretKey = process.env.JWT_SECRET;
const encodedKey = new TextEncoder().encode(secretKey);

interface TokenPayload {
  role?: string;
  [key: string]: unknown;
}

async function verifySession(token: string): Promise<TokenPayload | null> {
  if (!secretKey) {
    console.error("JWT_SECRET is not defined");
    return null;
  }

  try {
    const { payload } = await jwtVerify(token, encodedKey, {
      algorithms: ["HS256"],
    });
    return payload as TokenPayload;
  } catch {
    return null;
  }
}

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
  const session = token ? await verifySession(token) : null;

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
