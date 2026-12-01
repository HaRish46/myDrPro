"use client";

import { Heart } from "lucide-react";
import { useState } from "react";
import { WISHES } from "@/lib/constants/wishes";

export function LoveLetter() {
  const [open, setOpen] = useState(false);
  const { letter } = WISHES;

  return (
    <section id="letter" className="relative px-6 py-24">
      <h2 className="text-center font-script text-6xl text-brand-800">A letter for you</h2>

      {open ? (
        <article className="mx-auto mt-12 max-w-2xl animate-fade-up rounded-2xl bg-[#fffdf9] p-10 shadow-2xl shadow-blush-300/40 ring-1 ring-blush-100 sm:p-14 [background-image:repeating-linear-gradient(transparent,transparent_39px,#fde4ec_40px)]">
          <p className="font-hand text-3xl text-brand-800">{letter.greeting}</p>
          {letter.paragraphs.map((p) => (
            <p key={p} className="mt-6 font-hand text-2xl leading-10 text-slate-700">
              {p}
            </p>
          ))}
          <p className="mt-10 font-hand text-2xl text-slate-700">{letter.closing}</p>
          <p className="font-script text-4xl text-blush-500">{letter.signature}</p>
        </article>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group relative mx-auto mt-12 block aspect-[3/2] w-full max-w-md overflow-hidden rounded-2xl bg-blush-200 shadow-2xl shadow-blush-300/50 transition hover:-translate-y-1"
          aria-label="Open your letter"
        >
          <span className="absolute inset-x-0 bottom-0 h-full bg-blush-100 [clip-path:polygon(0_100%,50%_45%,100%_100%)]" />
          <span className="absolute inset-x-0 top-0 h-3/5 origin-top bg-blush-300 transition-transform duration-500 [clip-path:polygon(0_0,100%_0,50%_100%)] group-hover:[transform:rotateX(25deg)]" />
          <span className="absolute left-1/2 top-[58%] flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 animate-pulse-soft items-center justify-center rounded-full bg-brand-600 text-white shadow-lg ring-4 ring-white/60">
            <Heart className="h-7 w-7 fill-current" />
          </span>
          <span className="absolute inset-x-0 bottom-5 text-sm font-semibold text-brand-800">Tap to open</span>
        </button>
      )}
    </section>
  );
}
