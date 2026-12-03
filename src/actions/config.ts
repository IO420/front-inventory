const apiUrl = process.env.NEXT_PUBLIC_API_URL;
const login = process.env.NEXT_PUBLIC_LOGIN;

if (!apiUrl) {
  throw new Error("NEXT_PUBLIC_API_URL not defined");
}

if (!login) {
  throw new Error("NEXT_PUBLIC_LOGIN not defined");
}

const parsedApiUrl = new URL(apiUrl);

export const envConfig = {
  apiUrl,
  login,
  node: process.env.NODE_ENV,
  domain: process.env.NEXT_PUBLIC_DOMAIN,
  protocol: parsedApiUrl.protocol.replace(":", ""),
  hostname: parsedApiUrl.hostname,
  port: parsedApiUrl.port,
};
//IO
