"use client";

import { Heart } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { WISHES } from "@/lib/constants/wishes";

interface IBurst {
  id: number;
  dx: number;
  dy: number;
  size: number;
  delay: number;
}

const CANDLES = ["bg-blush-300", "bg-brand-500", "bg-blush-400"];

type CandleState = "unlit" | "lit" | "blown";

const COPY: Record<CandleState, { title: string; text: string }> = {
  unlit: { title: "Make a wish", text: "Light the candles, close your eyes, and make a wish." },
  lit: { title: "Make a wish", text: "Close your eyes, make a wish, and blow out the candles." },
  blown: { title: `Happy Birthday, ${WISHES.name}`, text: WISHES.wish },
};

export function BirthdayCake() {
  const [state, setState] = useState<CandleState>("unlit");
  const [bursts, setBursts] = useState<IBurst[]>([]);

  const light = () => {
    setBursts([]);
    setState("lit");
  };

  const blow = () => {
    setState("blown");
    setBursts(
      Array.from({ length: 28 }, (_, id) => {
        const angle = Math.random() * Math.PI * 2;
        const distance = 140 + Math.random() * 220;
        return { id, dx: Math.cos(angle) * distance, dy: Math.sin(angle) * distance - 80, size: 14 + Math.random() * 20, delay: Math.random() * 0.3 };
      })
    );
  };

  return (
    <section className="relative px-6 py-24 text-center">
      <h2 className="font-script text-6xl text-brand-800">{COPY[state].title}</h2>
      <p className="mt-3 text-slate-500">{COPY[state].text}</p>

      <div className="relative mx-auto mt-16 w-72">
        {bursts.map((b) => (
          <Heart
            key={b.id}
            className="absolute left-1/2 top-10 animate-burst fill-blush-400 text-blush-400"
            style={{ width: b.size, height: b.size, animationDelay: `${b.delay}s`, ["--dx" as string]: `${b.dx}px`, ["--dy" as string]: `${b.dy}px` }}
            aria-hidden
          />
        ))}

        <div className="flex justify-center gap-10">
          {CANDLES.map((color, i) => (
            <div key={color} className="flex flex-col items-center">
              <div className="relative h-7 w-3.5">
                {state === "lit" && (
                  <div className="h-full w-full origin-bottom animate-ignite" style={{ animationDelay: `${i * 250}ms` }}>
                    <div className="h-full w-full animate-flicker rounded-[50%_50%_50%_50%/60%_60%_40%_40%] bg-gradient-to-t from-orange-400 via-amber-300 to-yellow-100 shadow-[0_0_18px_6px_rgba(253,186,116,0.6)]" />
                  </div>
                )}
                {state === "blown" && <span className="absolute bottom-0 left-1/2 -ml-2 h-4 w-4 animate-smoke rounded-full bg-slate-400/50 blur-sm" />}
                <span className="absolute -bottom-0.5 left-1/2 h-1.5 w-0.5 -translate-x-1/2 rounded-full bg-slate-600" />
              </div>
              <div className={`h-14 w-3 rounded-sm ${color} [background-image:repeating-linear-gradient(45deg,transparent,transparent_4px,rgba(255,255,255,0.6)_4px,rgba(255,255,255,0.6)_8px)]`} />
            </div>
          ))}
        </div>
        <CakeTier className="h-20 w-56 bg-blush-200" frosting="bg-white" drips={[8, 30, 52, 74, 92]} />
        <CakeTier className="h-24 w-72 bg-blush-300" frosting="bg-brand-500" drips={[6, 22, 40, 58, 76, 94]}>
          <Heart className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/3 fill-white text-white" />
        </CakeTier>
        <div className="-mx-6 h-4 rounded-full bg-brand-700/20" />
      </div>

      <div className="mt-12">
        {state === "unlit" && (
          <Button onClick={light} className="rounded-full px-8">
            Light the candles
          </Button>
        )}
        {state === "lit" && (
          <Button onClick={blow} className="rounded-full px-8">
            Blow the candles
          </Button>
        )}
        {state === "blown" && (
          <Button variant="outline" onClick={light}>
            Light the candles again
          </Button>
        )}
      </div>
    </section>
  );
}

function CakeTier({ className, frosting, drips, children }: { className: string; frosting: string; drips: number[]; children?: React.ReactNode }) {
  return (
    <div className={`relative mx-auto rounded-t-2xl ${className}`}>
      <div className={`absolute inset-x-0 top-0 h-4 rounded-t-2xl ${frosting}`} />
      {drips.map((left, i) => (
        <span key={left} className={`absolute top-3 w-4 -translate-x-1/2 rounded-b-full ${frosting} ${i % 2 ? "h-7" : "h-5"}`} style={{ left: `${left}%` }} />
      ))}
      {children}
    </div>
  );
}
