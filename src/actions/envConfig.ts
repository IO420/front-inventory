const apiUrl = process.env.NEXT_PUBLIC_API_URL;
const login = process.env.NEXT_PUBLIC_LOGIN;
const domain = process.env.NEXT_PUBLIC_DOMAIN;
const jwtSecret = process.env.JWT_SECRET;

if (!apiUrl) {
  throw new Error("NEXT_PUBLIC_API_URL not defined");
}

if (!login) {
  throw new Error("NEXT_PUBLIC_LOGIN not defined");
}

if (!domain) {
  throw new Error("NEXT_PUBLIC_DOMAIN not defined");
}

const parsedApiUrl = new URL(apiUrl);

export const envConfig = {
  apiUrl,
  login,
  domain,
  jwtSecret,
  node: process.env.NODE_ENV,
  protocol: parsedApiUrl.protocol.replace(":", ""),
  hostname: parsedApiUrl.hostname,
  port: parsedApiUrl.port,
};
