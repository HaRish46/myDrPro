import { MaxWidth, SectionHeading } from "@/components/layout";
import { SURGERY_STEPS } from "@/lib/constants/home";

export function SurgeryJourney() {
  return (
    <section id="journey" className="border-y border-brand-100 bg-brand-50/60 py-20">
      <MaxWidth>
        <SectionHeading
          eyebrow="Your Surgery"
          title="What to expect, step by step"
          description="Surgery can feel overwhelming. Here is how we guide you through every stage."
        />
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SURGERY_STEPS.map(({ title, description, icon: Icon }, i) => (
            <li key={title} className="relative rounded-2xl bg-white p-6 shadow-sm">
              <span className="absolute right-5 top-5 text-3xl font-bold text-brand-100">{String(i + 1).padStart(2, "0")}</span>
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-600 text-white">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">{title}</h3>
              <p className="mt-1 text-sm text-slate-600">{description}</p>
            </li>
          ))}
        </ol>
      </MaxWidth>
    </section>
  );
}
