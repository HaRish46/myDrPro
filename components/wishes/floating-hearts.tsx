import { Heart } from "lucide-react";

const HEARTS = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 12 + ((i * 7) % 22),
  duration: 9 + ((i * 5) % 9),
  delay: (i * 1.3) % 12,
  tone: i % 3 === 0 ? "text-brand-500/40" : i % 2 ? "text-blush-300" : "text-blush-400/70",
}));

export function FloatingHearts() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
      {HEARTS.map((h, i) => (
        <Heart
          key={i}
          className={`absolute -bottom-10 animate-float-up fill-current ${h.tone}`}
          style={{ left: `${h.left}%`, width: h.size, height: h.size, animationDuration: `${h.duration}s`, animationDelay: `${h.delay}s` }}
        />
      ))}
    </div>
  );
}
