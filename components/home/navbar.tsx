import { LogIn, Stethoscope } from "lucide-react";
import Link from "next/link";
import { MaxWidth } from "@/components/layout";
import { buttonVariants } from "@/components/ui/button";
import { DOCTOR } from "@/lib/constants/home";
import { LOGIN_PATH, NAV_LINKS } from "@/lib/constants/navigation";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur">
      <MaxWidth className="flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
            <Stethoscope className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-bold text-brand-800">{DOCTOR.name}</span>
            <span className="block text-xs text-slate-500">{DOCTOR.title}</span>
          </span>
        </Link>
        <nav className="hidden gap-8 text-sm font-medium text-slate-600 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-brand-700">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href={LOGIN_PATH} className={buttonVariants({ variant: "outline", size: "sm" })}>
            <LogIn /> Login
          </Link>
          <a href="#book" className={buttonVariants({ size: "sm" })}>
            Book Appointment
          </a>
        </div>
      </MaxWidth>
    </header>
  );
}
