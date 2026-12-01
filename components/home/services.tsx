import { MaxWidth, SectionHeading } from "@/components/layout";
import { SERVICES } from "@/lib/constants/home";

export function Services() {
  return (
    <section id="services" className="py-20">
      <MaxWidth>
        <SectionHeading
          eyebrow="Surgical Services"
          title="Conditions we treat"
          description="Open and laparoscopic surgery for common general surgical problems, planned around your safety and comfort."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ title, description, icon: Icon }) => (
            <div
              key={title}
              className="group rounded-2xl border border-slate-100 p-6 transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700 transition group-hover:bg-brand-600 group-hover:text-white">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">{title}</h3>
              <p className="mt-1 text-sm text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </MaxWidth>
    </section>
  );
}
