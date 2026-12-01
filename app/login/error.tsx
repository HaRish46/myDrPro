"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function LoginError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50 px-6 text-center">
      <h1 className="text-xl font-semibold text-slate-900">We couldn&apos;t sign you in right now</h1>
      <p className="text-sm text-slate-500">Please try again in a moment.</p>
      <Button onClick={retry}>Try again</Button>
    </main>
  );
}
