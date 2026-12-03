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
  const isProduction = envConfig.node === "production";

  if (!token || !(await isValidToken(token))) {
    const response = NextResponse.redirect(new URL(loginUrl, request.url));

    const clearOptions = {
      httpOnly: true,
      secure: isProduction,
      sameSite: "lax" as const,
      ...(isProduction && envConfig.domain ? { domain: envConfig.domain } : {}),
      path: "/",
      maxAge: 0,
    };

    response.cookies.set("authToken", "", clearOptions);
    response.cookies.set("userName", "", clearOptions);

    if (isProduction && envConfig.domain) {
      response.cookies.set("authToken", "", { path: "/", maxAge: 0 });
      response.cookies.set("userName", "", { path: "/", maxAge: 0 });
    }

    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/create/products", "/create/productType", "/inventory"],
};
