import { Award, GraduationCap, Languages } from "lucide-react";
import { MaxWidth, SectionHeading } from "@/components/layout";
import { DOCTOR } from "@/lib/constants/home";

export function DoctorProfile() {
  return (
    <section id="doctor" className="bg-slate-50 py-20">
      <MaxWidth className="grid gap-12 md:grid-cols-[2fr_3fr]">
        <div className="flex aspect-[4/5] items-end justify-center rounded-3xl bg-gradient-to-br from-brand-600 to-brand-accent p-8 text-white">
          <div className="text-center">
            <div className="text-7xl font-bold opacity-90">{DOCTOR.initials}</div>
            <p className="mt-2 text-sm opacity-75">Doctor photo goes here</p>
          </div>
        </div>
        <div>
          <SectionHeading eyebrow="Meet your surgeon" title={DOCTOR.name} align="left" />
          <p className="text-brand-700">
            {DOCTOR.degrees} · {DOCTOR.title}
          </p>
          <p className="mt-5 text-slate-600">{DOCTOR.bio}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {DOCTOR.expertise.map((item) => (
              <span key={item} className="rounded-full bg-brand-100 px-3 py-1 text-xs font-medium text-brand-800">
                {item}
              </span>
            ))}
          </div>

          <div className="mt-8 space-y-4">
            {DOCTOR.qualifications.map((q, i) => (
              <div key={q.title} className="flex gap-4">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                  {i < 2 ? <GraduationCap className="h-4 w-4" /> : <Award className="h-4 w-4" />}
                </div>
                <div>
                  <p className="font-semibold text-slate-900">
                    {q.title} <span className="font-normal text-slate-400">· {q.year}</span>
                  </p>
                  <p className="text-sm text-slate-600">{q.place}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-slate-600">
            <Languages className="h-4 w-4 text-brand-600" /> Consults in {DOCTOR.languages.join(", ")}
          </p>
        </div>
      </MaxWidth>
    </section>
  );
}
