import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const WISHES_COOKIE = "wishes_access";

export function accessToken(password: string) {
  return createHash("sha256").update(`mydrpro-wishes:${password}`).digest("hex");
}

export function safeEqual(a: string, b: string) {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

export async function isWishesUnlocked() {
  const password = process.env.WISHES_PASSWORD;
  if (!password) return false;
  const token = (await cookies()).get(WISHES_COOKIE)?.value;
  return !!token && safeEqual(token, accessToken(password));
}
