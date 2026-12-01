import { MaxWidth } from "@/components/layout";
import { CLINIC, DOCTOR } from "@/lib/constants/home";

export function Footer() {
  return (
    <footer className="mt-auto bg-brand-900 py-6 text-sm text-brand-100">
      <MaxWidth className="flex flex-col items-center justify-between gap-2 sm:flex-row">
        <p>
          &copy; {new Date().getFullYear()} {CLINIC.name}
        </p>
        <p>
          {DOCTOR.name} · {DOCTOR.degrees}
        </p>
      </MaxWidth>
    </footer>
  );
}
