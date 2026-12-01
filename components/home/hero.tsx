import { CircleCheck } from "lucide-react";
import { MaxWidth } from "@/components/layout";
import { buttonVariants } from "@/components/ui/button";
import { CLINIC, DOCTOR, HERO } from "@/lib/constants/home";

export function Hero() {
  return (
    <section id="home" className="bg-gradient-to-b from-brand-50 to-white">
      <MaxWidth className="grid items-center gap-12 py-20 md:grid-cols-2">
        <div>
          <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-800">{HERO.badge}</span>
          <h1 className="mt-5 text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">
            Expert surgical care, <span className="text-brand-600">from diagnosis to recovery</span>
          </h1>
          <p className="mt-5 text-lg text-slate-600">
            {DOCTOR.name} treats gallbladder stones, hernias, appendicitis, piles, fissures, breast and thyroid lumps, and more,
            using the least invasive approach possible.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-slate-700">
            {HERO.highlights.map((text) => (
              <li key={text} className="flex items-center gap-2">
                <CircleCheck className="h-4 w-4 text-brand-600" /> {text}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#book" className={buttonVariants({ variant: "elevated" })}>
              Book a Consultation
            </a>
            <a href={`tel:${CLINIC.phone}`} className={buttonVariants({ variant: "outline" })}>
              Call Clinic
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-3xl bg-brand-200/40 blur-2xl" />
          <div className="rounded-3xl border border-brand-100 bg-white p-8 shadow-xl">
            <div className="flex items-center gap-5">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-accent text-3xl font-bold text-white">
                {DOCTOR.initials}
              </div>
              <div>
                <p className="text-xl font-bold text-slate-900">{DOCTOR.name}</p>
                <p className="text-sm text-brand-700">{DOCTOR.title}</p>
                <p className="mt-1 text-xs text-slate-500">{DOCTOR.degrees}</p>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              <Stat value={`${DOCTOR.experienceYears}+`} label="Years exp." />
              <Stat value={DOCTOR.surgeries} label="Surgeries" />
              <Stat value={DOCTOR.patients} label="Patients" />
            </div>
            <div className="mt-6 rounded-xl bg-brand-50 p-4 text-sm text-brand-900">
              <p className="font-semibold">Consultation hours</p>
              <p className="text-brand-700">
                {CLINIC.timings[0].days}: {CLINIC.timings[0].hours}
              </p>
            </div>
          </div>
        </div>
      </MaxWidth>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl bg-slate-50 p-3">
      <p className="text-lg font-bold text-slate-900">{value}</p>
      <p className="text-xs text-slate-500">{label}</p>
    </div>
  );
}
