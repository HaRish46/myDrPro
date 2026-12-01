"use client";

import { CalendarCheck, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import { MaxWidth } from "@/components/layout";
import { Button, buttonVariants } from "@/components/ui/button";
import { CLINIC, DOCTOR, SERVICES, TIME_SLOTS } from "@/lib/constants/home";

const inputCls =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20";

export function Booking() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const message = [
      `Appointment request for ${DOCTOR.name}`,
      `Name: ${f.name}`,
      `Phone: ${f.phone}`,
      `Concern: ${f.service}`,
      `Preferred: ${f.date} at ${f.time}`,
      f.reason && `Details: ${f.reason}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(`https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
    setSent(true);
  };

  return (
    <section id="book" className="bg-brand-700 py-20">
      <MaxWidth className="grid gap-10 md:grid-cols-[3fr_2fr]">
        <div className="rounded-3xl bg-white p-8 shadow-2xl">
          <h2 className="flex items-center gap-2 text-2xl font-bold text-slate-900">
            <CalendarCheck className="h-6 w-6 text-brand-600" /> Book a consultation
          </h2>
          <p className="mt-1 text-sm text-slate-500">Your request opens in WhatsApp. The clinic will confirm your slot.</p>
          {sent ? (
            <div className="mt-6 rounded-xl bg-brand-50 p-6 text-brand-900">
              <p className="font-semibold">Thank you! Please send the WhatsApp message to complete your request.</p>
              <p className="mt-1 text-sm">If WhatsApp did not open, call us at {CLINIC.phone}.</p>
              <Button variant="link" className="mt-3 px-0" onClick={() => setSent(false)}>
                Book another appointment
              </Button>
            </div>
          ) : (
            <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={onSubmit}>
              <Field label="Full name">
                <input required name="name" className={inputCls} placeholder="Patient name" />
              </Field>
              <Field label="Phone">
                <input required name="phone" type="tel" className={inputCls} placeholder="+91" />
              </Field>
              <Field label="Concern">
                <select name="service" className={inputCls}>
                  {SERVICES.map((s) => (
                    <option key={s.title}>{s.title}</option>
                  ))}
                  <option>Other / Not sure</option>
                </select>
              </Field>
              <Field label="Preferred date">
                <input required name="date" type="date" className={inputCls} />
              </Field>
              <Field label="Preferred time">
                <select name="time" className={inputCls}>
                  {TIME_SLOTS.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </Field>
              <Field label="Symptoms / reports (optional)">
                <input name="reason" className={inputCls} placeholder="Briefly describe" />
              </Field>
              <Button type="submit" className="sm:col-span-2">
                <MessageCircle /> Request via WhatsApp
              </Button>
            </form>
          )}
        </div>

        <div className="space-y-6 text-brand-50">
          <InfoBlock icon={<Clock className="h-5 w-5" />} title="Clinic timings">
            {CLINIC.timings.map((t) => (
              <p key={t.days}>
                <span className="font-semibold text-white">{t.days}:</span> {t.hours}
              </p>
            ))}
          </InfoBlock>
          <InfoBlock icon={<MapPin className="h-5 w-5" />} title="Address">
            <p>{CLINIC.address}</p>
          </InfoBlock>
          <InfoBlock icon={<Phone className="h-5 w-5" />} title="Phone">
            <a href={`tel:${CLINIC.phone}`} className="hover:underline">
              {CLINIC.phone}
            </a>
          </InfoBlock>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CLINIC.address)}`}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "outline", className: "w-full border-brand-500 text-white hover:bg-brand-800" })}
          >
            <MapPin /> Get directions
          </a>
        </div>
      </MaxWidth>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

function InfoBlock({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">{icon}</div>
      <div className="text-sm">
        <p className="mb-1 font-semibold text-white">{title}</p>
        {children}
      </div>
    </div>
  );
}
