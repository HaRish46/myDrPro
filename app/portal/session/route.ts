import { cookies } from "next/headers";
import { PORTAL_PATH } from "@/lib/constants/navigation";
import { WISHES_COOKIE } from "@/lib/wishes/auth";

export async function DELETE() {
  (await cookies()).set(WISHES_COOKIE, "", { path: PORTAL_PATH, maxAge: 0 });
  return new Response(null, { status: 204 });
}
