import { CalendarCheck, ShieldCheck, Stethoscope } from "lucide-react";
import type { IFeature } from "@/types";

export const APP_NAME = "MyDrPro";

export const HERO_CONTENT = {
  badge: "Sample project",
  title: "Welcome to",
  highlight: APP_NAME,
  subtitle:
    "A starter Next.js application with a clean structure, light/dark theming, and a ready-to-deploy setup. Build your features from here.",
  primaryCta: { label: "Explore Features", href: "#features" },
  secondaryCta: { label: "Health Check", href: "/api/health" },
} as const;

export const FEATURES: IFeature[] = [
  {
    title: "Appointments",
    description: "Placeholder for scheduling and managing appointments.",
    icon: CalendarCheck,
  },
  {
    title: "Practitioners",
    description: "Placeholder for practitioner profiles and availability.",
    icon: Stethoscope,
  },
  {
    title: "Secure by default",
    description: "Placeholder for authentication, roles, and data protection.",
    icon: ShieldCheck,
  },
];
