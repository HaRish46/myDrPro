"use client";

import { Heart } from "lucide-react";
import { useInView } from "@/hooks/use-in-view";
import { WISHES } from "@/lib/constants/wishes";

const STEP_MS = 220;

export function PromiseNote() {
  const [ref, inView] = useInView<HTMLDivElement>(0.2);
  const { promises } = WISHES;
  const reveal = inView ? "motion-safe:animate-fade-up" : "motion-safe:opacity-0";
  const delay = (step: number) => ({ animationDelay: `${step * STEP_MS}ms` });

  return (
    <section className="relative px-6 pb-24 pt-8">
      <div
        ref={ref}
        className="relative mx-auto max-w-2xl rounded-3xl bg-[#fffdf9] px-8 pb-12 pt-16 shadow-2xl shadow-blush-300/40 ring-1 ring-blush-200 sm:px-14"
      >
        <div className="pointer-events-none absolute inset-3 rounded-2xl border border-dashed border-blush-200" />
        <span className="absolute -top-8 left-1/2 flex h-16 w-16 -translate-x-1/2 animate-pulse-soft items-center justify-center rounded-full bg-brand-600 text-white shadow-lg ring-4 ring-white">
          <Heart className="h-7 w-7 fill-current" />
        </span>

        <h2 className="text-center font-script text-6xl text-brand-800">{promises.title}</h2>
        <p className={`mt-4 text-center font-hand text-2xl text-slate-600 ${reveal}`}>{promises.intro}</p>

        <ul className="mt-8 space-y-4">
          {promises.items.map((item, i) => (
            <li key={item} style={delay(i + 1)} className={`flex gap-3 ${reveal}`}>
              <Heart className="mt-2 h-5 w-5 shrink-0 fill-blush-400 text-blush-400" />
              <p className="font-hand text-2xl leading-9 text-slate-700">{item}</p>
            </li>
          ))}
        </ul>

        <div style={delay(promises.items.length + 1)} className={`mt-10 text-center ${reveal}`}>
          <p className="font-hand text-2xl text-brand-800">{promises.closing}</p>
          <p className="mt-3 flex items-center justify-center gap-2 font-script text-4xl text-blush-500">
            {promises.signature} <Heart className="h-6 w-6 animate-pulse-soft fill-blush-400 text-blush-400" />
          </p>
        </div>
      </div>
    </section>
  );
}
