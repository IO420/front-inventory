import "server-only";
import { jwtVerify } from "jose";
import { envConfig } from "@/actions/envConfig";

const encodedKey = envConfig.jwtSecret
  ? new TextEncoder().encode(envConfig.jwtSecret)
  : null;

export interface TokenPayload {
  role?: string;
  [key: string]: unknown;
}

export async function verifySession(
  token: string | undefined,
): Promise<TokenPayload | null> {
  if (!encodedKey) {
    console.error("JWT_SECRET is not defined");
    return null;
  }

  if (!token) {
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