import "server-only";

import { headers } from "next/headers";
import { getToken } from "next-auth/jwt";

export async function getServerAccessToken(): Promise<string | null> {
  const token = await getToken({
    req: { headers: await headers() } as Parameters<typeof getToken>[0]["req"],
    secret: process.env.AUTH_SECRET,
  });

  return (token?.accessToken as string | undefined) ?? null;
}
