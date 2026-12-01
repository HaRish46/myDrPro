"use server";

import { cookies } from "next/headers";
import { RedirectType, redirect } from "next/navigation";
import { LOGIN_PATH, PORTAL_PATH } from "@/lib/constants/navigation";
import { WISHES_COOKIE, accessToken, safeEqual } from "./auth";

export interface SignInState {
  error: string | null;
  attempts: number;
  userId: string;
}

export async function signIn(prev: SignInState, formData: FormData): Promise<SignInState> {
  const attempts = prev.attempts + 1;
  const userId = String(formData.get("userId") ?? "");
  const password = process.env.WISHES_PASSWORD;
  const attempt = String(formData.get("password") ?? "").trim();
  if (!password || !safeEqual(accessToken(attempt), accessToken(password))) {
    return { error: "Invalid user ID or password. Please try again.", attempts, userId };
  }

  (await cookies()).set(WISHES_COOKIE, accessToken(password), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: PORTAL_PATH,
    maxAge: 60 * 60 * 24 * 30,
  });
  redirect(PORTAL_PATH, RedirectType.replace);
}

export async function signOut() {
  (await cookies()).set(WISHES_COOKIE, "", { path: PORTAL_PATH, maxAge: 0 });
  redirect(LOGIN_PATH, RedirectType.replace);
}
