import { ChevronDown, Sparkles } from "lucide-react";
import { WISHES } from "@/lib/constants/wishes";

export function WishesHero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div className="absolute left-1/2 top-1/2 -z-10 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blush-200/50 blur-3xl" />
      <p className="flex animate-fade-up items-center gap-2 text-xs font-semibold uppercase tracking-[0.35em] text-brand-700">
        <Sparkles className="h-4 w-4" /> For you, today and always <Sparkles className="h-4 w-4" />
      </p>
      <h1 className="mt-6 animate-fade-up font-script text-7xl leading-none text-brand-800 [animation-delay:200ms] sm:text-9xl">
        Happy Birthday
      </h1>
      <p className="mt-2 animate-fade-up bg-gradient-to-r from-blush-400 via-blush-500 to-brand-600 bg-clip-text font-script text-8xl leading-tight text-transparent [animation-delay:500ms] sm:text-[10rem]">
        {WISHES.name}
      </p>
      <p className="mt-6 max-w-xl animate-fade-up text-lg text-slate-600 [animation-delay:800ms]">{WISHES.heroLine}</p>
      <a href="#letter" className="absolute bottom-10 flex flex-col items-center gap-1 text-sm text-brand-700">
        Scroll, there&apos;s more
        <ChevronDown className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  );
}
