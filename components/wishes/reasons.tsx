import { Heart } from "lucide-react";
import { WISHES } from "@/lib/constants/wishes";

export function Reasons() {
  return (
    <section className="relative overflow-hidden bg-brand-800 px-6 py-24 text-white">
      <Heart className="absolute -right-20 -top-20 h-80 w-80 fill-brand-700 text-brand-700" aria-hidden />
      <Heart className="absolute -bottom-16 -left-16 h-64 w-64 fill-brand-700/60 text-brand-700/60" aria-hidden />
      <div className="relative mx-auto max-w-5xl">
        <h2 className="text-center font-script text-6xl text-blush-200">Reasons I adore you</h2>
        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WISHES.reasons.map((reason, i) => (
            <li
              key={reason}
              className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:-translate-y-1 hover:bg-white/10"
            >
              <span className="relative flex h-12 w-12 items-center justify-center">
                <Heart className="absolute h-12 w-12 fill-blush-300 text-blush-300 transition group-hover:scale-110" />
                <span className="relative text-sm font-bold text-brand-900">{i + 1}</span>
              </span>
              <p className="mt-4 text-lg text-blush-50">{reason}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
