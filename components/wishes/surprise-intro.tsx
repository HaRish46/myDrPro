"use client";

import { Heart, Stethoscope } from "lucide-react";
import { useEffect, useState } from "react";
import { APP_NAME } from "@/lib/constants/home";

type Phase = "loading" | "reveal" | "done";

export function SurpriseIntro() {
  const [phase, setPhase] = useState<Phase>("loading");

  useEffect(() => {
    const toReveal = setTimeout(() => setPhase("reveal"), 1900);
    const toDone = setTimeout(() => setPhase("done"), 3300);
    return () => {
      clearTimeout(toReveal);
      clearTimeout(toDone);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      onClick={() => setPhase("done")}
      className={`fixed inset-0 z-[90] flex items-center justify-center overflow-hidden transition-colors duration-700 ${phase === "reveal" ? "bg-transparent" : "bg-slate-50"}`}
      aria-hidden
    >
      {phase === "loading" ? (
        <div className="w-72 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white">
            <Stethoscope className="h-6 w-6" />
          </span>
          <p className="mt-4 font-semibold text-slate-900">{APP_NAME} Portal</p>
          <p className="mt-1 text-sm text-slate-500">Loading your dashboard…</p>
          <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-slate-200">
            <div className="h-full animate-loading-bar rounded-full bg-brand-600" />
          </div>
        </div>
      ) : (
        <Heart className="h-40 w-40 animate-heart-zoom fill-blush-300 text-blush-300" />
      )}
    </div>
  );
}
