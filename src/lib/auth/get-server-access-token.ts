import "server-only";

import { headers } from "next/headers";
import { getToken } from "next-auth/jwt";

// On https NextAuth adds "__Secure-" to its cookie name, and getToken only
// finds the cookie when it is told which name to look for.
const SECURE_SESSION_COOKIE = "__Secure-authjs.session-token";

// The login token lives inside NextAuth's encrypted, httpOnly cookie. Only
// server code can open it, so the token never reaches the browser.
export async function getServerAccessToken(): Promise<string | null> {
  const requestHeaders = await headers();
  const cookieHeader = requestHeaders.get("cookie") ?? "";

  const session = await getToken({
    req: { headers: requestHeaders },
    secret: process.env.AUTH_SECRET,
    secureCookie: cookieHeader.includes(SECURE_SESSION_COOKIE),
  });

  return session?.accessToken ?? null;
}
