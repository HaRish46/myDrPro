import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { HeroLayout, MaxWidth } from "@/components/layout";
import { GradientText } from "@/components/typography/gradient-text";
import { buttonVariants } from "@/components/ui/button";
import { HERO_CONTENT } from "@/lib/constants/home";

export function Hero() {
  return (
    <HeroLayout id="home">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        <div className="absolute -top-32 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute top-40 right-10 h-64 w-64 rounded-full bg-accent/20 blur-3xl animate-float" />
      </div>
      <MaxWidth size="narrow" className="text-center">
        <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          {HERO_CONTENT.badge}
        </span>
        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-6xl">
          {HERO_CONTENT.title} <GradientText>{HERO_CONTENT.highlight}</GradientText>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">{HERO_CONTENT.subtitle}</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href={HERO_CONTENT.primaryCta.href} className={buttonVariants({ size: "lg" })}>
            {HERO_CONTENT.primaryCta.label}
            <ArrowRight />
          </a>
          <Link href={HERO_CONTENT.secondaryCta.href} className={buttonVariants({ variant: "secondary", size: "lg" })}>
            {HERO_CONTENT.secondaryCta.label}
          </Link>
        </div>
      </MaxWidth>
    </HeroLayout>
  );
}
