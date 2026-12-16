import "server-only";

import { NextResponse } from "next/server";

import { getServerAccessToken } from "@/lib/auth/get-server-access-token";
import { HTTP_STATUS } from "@/lib/constants/api";
import { SERVER_API_URL } from "@/lib/constants/server-api";
import type { ActionResult } from "@/types/action-result";

type ApiMessageBody = { message?: string };

type WriteMethod = "POST" | "PATCH" | "DELETE";

// Calls the backend as the logged-in user. Returns null when nobody is
// logged in, so the caller can answer without calling the backend at all.
export async function fetchWithToken(
  path: string,
  init?: RequestInit,
): Promise<Response | null> {
  const token = await getServerAccessToken();
  if (!token) return null;

  return fetch(`${SERVER_API_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });
}

// For server actions: sends a change and returns an ActionResult, the same
// way postToApi in server-api.ts does.
export async function sendWithToken(
  path: string,
  method: WriteMethod,
  body?: unknown,
): Promise<ActionResult> {
  try {
    const response = await fetchWithToken(path, {
      method,
      ...(body !== undefined && { body: JSON.stringify(body) }),
    });

    if (!response) return { success: false, message: "Unauthorized" };

    const data: ApiMessageBody = await response.json().catch(() => ({}));

    return {
      success: response.ok,
      message: data.message ?? response.statusText,
    };
  } catch {
    return { success: false, message: "Network error" };
  }
}

// For the read routes the browser calls (app/api/...): adds the token on the
// server and passes the backend's answer back as it is.
export async function forwardGetWithToken(path: string) {
  const response = await fetchWithToken(path);

  if (!response) {
    return NextResponse.json(
      { message: "Unauthorized" },
      { status: HTTP_STATUS.UNAUTHORIZED },
    );
  }

  const body: unknown = await response.json().catch(() => ({}));
  return NextResponse.json(body, { status: response.status });
}
