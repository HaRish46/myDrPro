import type { Metadata } from "next";
import { CalendarCheck, ClipboardList, Clock, ShieldCheck, Stethoscope, Users } from "lucide-react";
import Link from "next/link";
import { LoginForm } from "@/components/login/login-form";
import { APP_NAME, CLINIC } from "@/lib/constants/home";

export const metadata: Metadata = {
  title: { absolute: `Sign in | ${APP_NAME} Portal` },
  robots: { index: false, follow: false },
};

const PORTAL_FEATURES = [
  { icon: CalendarCheck, text: "Manage appointments and daily schedules" },
  { icon: ClipboardList, text: "Access patient records and surgical notes" },
  { icon: Users, text: "Coordinate with your clinic team" },
];

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { reason } = await searchParams;

  return (
    <main className="grid min-h-screen bg-slate-50 lg:grid-cols-2">
      <section className="relative hidden overflow-hidden bg-brand-800 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-700/60" />
        <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-brand-900/60" />
        <Link href="/" className="relative flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-brand-700">
            <Stethoscope className="h-5 w-5" />
          </span>
          <span className="text-xl font-bold">{APP_NAME} Portal</span>
        </Link>
        <div className="relative max-w-md">
          <h1 className="text-4xl font-bold leading-tight">Welcome back, Doctor.</h1>
          <p className="mt-4 text-brand-100">Sign in to the {CLINIC.name} portal to continue.</p>
          <ul className="mt-10 space-y-4">
            {PORTAL_FEATURES.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm text-brand-50">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
                  <Icon className="h-4 w-4" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-xs text-brand-200">© {new Date().getFullYear()} {CLINIC.name}. Authorised users only.</p>
      </section>

      <section className="flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-md">
          <Link href="/" className="mb-10 flex items-center gap-2.5 lg:hidden">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
              <Stethoscope className="h-5 w-5" />
            </span>
            <span className="text-lg font-bold text-brand-800">{APP_NAME} Portal</span>
          </Link>
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
            <h2 className="text-2xl font-bold text-slate-900">Sign in to your account</h2>
            <p className="mt-1 text-sm text-slate-500">Enter your credentials to access the portal.</p>
            {reason === "timeout" && (
              <p className="mt-6 flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
                <Clock className="h-4 w-4 shrink-0" /> You were signed out due to inactivity.
              </p>
            )}
            <div className="mt-8">
              <LoginForm />
            </div>
          </div>
          <p className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="h-4 w-4 text-brand-600" /> Secure sign-in · sessions end after 2 minutes of inactivity
          </p>
          <p className="mt-2 text-center text-xs">
            <Link href="/" className="text-slate-500 hover:text-brand-700">
              ← Back to website
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
