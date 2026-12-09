import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";
import { envConfig } from "./actions/config";

const secretKey = process.env.JWT_SECRET;
const encodedKey = new TextEncoder().encode(secretKey);

async function isValidToken(token: string): Promise<boolean> {
  if (!secretKey) {
    console.error("JWT_SECRET is not defined");
    return false;
  }

  try {
    await jwtVerify(token, encodedKey, {
      algorithms: ["HS256"],
    });
    return true;
  } catch {
    return false;
  }
}

export async function proxy(request: NextRequest) {
  const token = request.cookies.get("authToken")?.value;

  if (!token || !(await isValidToken(token))) {
    const response = NextResponse.redirect(
      new URL(envConfig.login, request.url),
    );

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

    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/create/products",
    "/create/productType",
    "/create/units",
    "/inventory",
    "/inventory/stock",
    "/sell",
  ],
};
