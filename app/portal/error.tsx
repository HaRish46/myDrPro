"use client";

import { Heart } from "lucide-react";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function WishesError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-5 bg-gradient-to-br from-blush-100 via-white to-brand-50 px-6 text-center">
      <Heart className="h-12 w-12 fill-blush-300 text-blush-300" />
      <h1 className="text-2xl font-semibold text-brand-800">Something went wrong opening your surprise</h1>
      <p className="text-sm text-slate-500">Please try again in a moment.</p>
      <Button onClick={retry}>Try again</Button>
    </main>
  );
}
