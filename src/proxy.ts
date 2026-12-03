import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";
import { envConfig } from "./actions/config";

const secretKey = process.env.JWT_SECRET;
const encodedKey = new TextEncoder().encode(secretKey);

async function isValidToken(token: string): Promise<boolean> {
  if (!secretKey) {
    console.error("JWT_SECRET ist not defined");
    return false;
  }

  try {
    await jwtVerify(token, encodedKey, {
      algorithms: ["HS256"],
    });
    return true;
  } catch (error) {
    return false;
  }
}

export async function proxy(request: NextRequest) {
  const token = request.cookies.get("authToken")?.value;
  const loginUrl = envConfig.login;

  if (!loginUrl) {
    throw new Error("NEXT_PUBLIC_LOGIN not defined");
  }

  if (!token || !(await isValidToken(token))) {
    const response = NextResponse.redirect(new URL(loginUrl, request.url));
    const isHttps = request.nextUrl.protocol === "https:";
    const cookieDomain = envConfig.domain;

    if (cookieDomain) {
      response.cookies.set("authToken", "", {
        path: "/",
        domain: cookieDomain,
        maxAge: 0,
        httpOnly: true,
        secure: isHttps,
        sameSite: "lax",
      });
      response.cookies.set("userName", "", {
        path: "/",
        domain: cookieDomain,
        maxAge: 0,
        httpOnly: true,
        secure: isHttps,
        sameSite: "lax",
      });
    }

    response.cookies.set("authToken", "", {
      path: "/",
      maxAge: 0,
      httpOnly: true,
      secure: isHttps,
      sameSite: "lax",
    });
    response.cookies.set("userName", "", {
      path: "/",
      maxAge: 0,
      httpOnly: true,
      secure: isHttps,
      sameSite: "lax",
    });

    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/create/products", "/create/productType", "/inventory"],
};
