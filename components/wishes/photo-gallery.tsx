"use client";

import { ChevronLeft, ChevronRight, Heart, ImagePlus, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useInView } from "@/hooks/use-in-view";
import { WISHES, type IWishPhoto } from "@/lib/constants/wishes";

const TILTS = [-4, 3, -2, 4, -3, 2];
const photos = WISHES.photos;

export function PhotoGallery() {
  const [gridRef, visible] = useInView<HTMLDivElement>();
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="relative px-6 py-24">
      <h2 className="text-center font-script text-6xl text-brand-800">Moments with you</h2>
      <p className="mt-3 text-center text-slate-500">Every picture, a favourite memory. Tap one to relive it.</p>
      <div ref={gridRef} className="mx-auto mt-16 flex max-w-5xl flex-wrap justify-center gap-x-8 gap-y-14">
        {photos.map((photo, i) => (
          <div
            key={photo.caption}
            className={`w-full max-w-xs ${visible ? "motion-safe:animate-drop-in" : "motion-safe:opacity-0"}`}
            style={{ "--tilt": `${TILTS[i % TILTS.length]}deg`, "--from-tilt": `${TILTS[i % TILTS.length] * -5}deg`, animationDelay: `${i * 140}ms` } as React.CSSProperties}
          >
            <TiltCard photo={photo} index={i} onOpen={() => setActive(i)} />
          </div>
        ))}
      </div>
      {active !== null && <Lightbox index={active} onChange={setActive} onClose={() => setActive(null)} />}
    </section>
  );
}

function TiltCard({ photo, index, onOpen }: { photo: IWishPhoto; index: number; onOpen: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);

  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 16}deg) rotateY(${(x - 0.5) * 18}deg) scale(1.06)`;
    el.style.setProperty("--gx", `${x * 100}%`);
    el.style.setProperty("--gy", `${y * 100}%`);
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={onOpen}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      aria-label={`Open photo: ${photo.caption}`}
      className="group relative mx-auto block w-full max-w-xs cursor-zoom-in bg-white p-3 pb-4 text-left shadow-xl shadow-blush-300/30 transition-transform duration-200 ease-out will-change-transform hover:z-10 hover:shadow-2xl hover:shadow-blush-400/40"
    >
      <span className="absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 rotate-[-4deg] bg-blush-200/80" />
      <div className="relative aspect-[4/5] overflow-hidden">
        <PhotoFace photo={photo} index={index} sizes="320px" />
        <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [background:radial-gradient(circle_at_var(--gx,50%)_var(--gy,50%),rgba(255,255,255,0.55),transparent_55%)]" />
      </div>
      <span className="mt-3 flex items-center justify-center gap-2 font-hand text-2xl text-slate-700">
        {photo.caption} <Heart className="h-4 w-4 fill-blush-400 text-blush-400 transition-transform group-hover:scale-125" />
      </span>
    </button>
  );
}

function PhotoFace({ photo, index, sizes, className = "" }: { photo: IWishPhoto; index: number; sizes: string; className?: string }) {
  return (
    <div className={`relative h-full w-full bg-gradient-to-br from-blush-100 via-blush-200 to-brand-100 ${className}`}>
      {photo.src ? (
        <Image src={photo.src} alt={photo.caption} fill sizes={sizes} className="object-cover object-[50%_30%]" />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-2 text-blush-500/70">
          <ImagePlus className="h-10 w-10" />
          <span className="text-xs font-medium">Photo {index + 1}</span>
        </div>
      )}
    </div>
  );
}

function Lightbox({ index, onChange, onClose }: { index: number; onChange: (i: number) => void; onClose: () => void }) {
  const go = useCallback((step: number) => onChange((index + step + photos.length) % photos.length), [index, onChange]);
  const photo = photos[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [go, onClose]);

  return (
    <div role="dialog" aria-modal="true" aria-label={photo.caption} onClick={onClose} className="fixed inset-0 z-[80] flex items-center justify-center bg-blush-100/80 px-4 backdrop-blur-md animate-fade-up [animation-duration:300ms]">
      <button type="button" onClick={onClose} aria-label="Close" className="absolute right-5 top-5 rounded-full bg-white/80 p-2 text-brand-800 shadow hover:bg-white">
        <X className="h-5 w-5" />
      </button>
      <button type="button" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous photo" className="absolute left-3 rounded-full bg-white/80 p-3 text-brand-800 shadow hover:bg-white sm:left-8">
        <ChevronLeft className="h-6 w-6" />
      </button>
      <figure key={index} onClick={(e) => e.stopPropagation()} className="w-full max-w-md animate-zoom-in bg-white p-4 pb-6 shadow-2xl shadow-blush-400/40">
        <div className="relative aspect-[4/5] max-h-[68vh] overflow-hidden">
          <PhotoFace photo={photo} index={index} sizes="(max-width: 640px) 100vw, 448px" className="motion-safe:animate-ken-burns" />
        </div>
        <figcaption className="mt-4 text-center font-script text-4xl text-brand-800">{photo.caption}</figcaption>
        <p className="mt-1 text-center text-xs text-slate-400">
          {index + 1} / {photos.length}
        </p>
      </figure>
      <button type="button" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next photo" className="absolute right-3 rounded-full bg-white/80 p-3 text-brand-800 shadow hover:bg-white sm:right-8">
        <ChevronRight className="h-6 w-6" />
      </button>
    </div>
  );
}
