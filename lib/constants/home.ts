import {
  Activity,
  Bandage,
  ClipboardList,
  Droplet,
  Footprints,
  HeartHandshake,
  Hospital,
  Microscope,
  Ribbon,
  Scan,
  Scissors,
  ShieldPlus,
  Siren,
} from "lucide-react";
import type { IQualification, IService, IStep, ITiming } from "@/types";

export const APP_NAME = "MyDrPro";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const SEO = {
  title: "Dr. P. Meghana — General & Laparoscopic Surgeon in Hyderabad",
  description:
    "Dr. P. Meghana, MBBS, MS (General Surgery) — General & Laparoscopic Surgeon in Hyderabad. Treatment for hernia, gallbladder stones, appendicitis, piles, fissure, fistula, breast & thyroid lumps, varicose veins and diabetic foot. Book an appointment.",
  keywords: [
    "Dr P Meghana",
    "Dr. P. Meghana surgeon",
    "general surgeon in Hyderabad",
    "laparoscopic surgeon Hyderabad",
    "best general surgeon near me",
    "hernia surgery Hyderabad",
    "gallbladder stone surgery Hyderabad",
    "appendicitis surgery",
    "piles fissure fistula treatment Hyderabad",
    "breast lump surgeon",
    "thyroid surgery Hyderabad",
    "varicose veins treatment",
    "diabetic foot care Hyderabad",
    "lady surgeon Hyderabad",
  ],
};

// TODO: replace placeholder contact details, timings and numbers with real clinic information.
export const CLINIC = {
  name: "Dr. P. Meghana Surgical Clinic",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  address: "Plot 12, Main Road, Hyderabad 500055",
  addressParts: { street: "Plot 12, Main Road", city: "Hyderabad", region: "Telangana", postalCode: "500055", country: "IN" },
  openingHours: ["Mo-Sa 10:00-13:00", "Mo-Sa 17:00-20:30"],
  timings: [
    { days: "Mon – Sat", hours: "10:00 AM – 1:00 PM, 5:00 PM – 8:30 PM" },
    { days: "Sunday", hours: "By appointment only" },
  ] satisfies ITiming[],
};

export const DOCTOR = {
  name: "Dr. P. Meghana",
  initials: "PM",
  title: "General & Laparoscopic Surgeon",
  degrees: "MBBS, MS (General Surgery)",
  experienceYears: 10,
  surgeries: "3,000+",
  patients: "8,000+",
  languages: ["English", "Telugu", "Hindi"],
  bio: "Dr. P. Meghana is a General Surgeon with over a decade of experience in open and laparoscopic (keyhole) surgery. She treats gallbladder stones, hernias, appendicitis, piles, fissures, fistulas, breast and thyroid lumps, and diabetic foot problems. She believes in explaining every option clearly, choosing the least invasive approach, and staying with patients from the first consultation to full recovery.",
  expertise: [
    "Laparoscopic surgery",
    "Hernia repair",
    "Gallbladder surgery",
    "Piles, fissure & fistula",
    "Breast & thyroid",
    "Wound & diabetic foot care",
  ],
  qualifications: [
    { year: "MBBS", title: "Bachelor of Medicine & Surgery", place: "Medical College, Hyderabad" },
    { year: "MS", title: "Master of Surgery, General Surgery", place: "Medical College, Hyderabad" },
    { year: "Experience", title: "Senior Resident, Department of General Surgery", place: "Multispeciality Hospital" },
    { year: "Present", title: "Consultant General & Laparoscopic Surgeon", place: CLINIC.name },
  ] satisfies IQualification[],
};

export const HERO = {
  badge: "General & Laparoscopic Surgeon in Hyderabad",
  highlights: [
    "Keyhole surgery with smaller cuts & faster recovery",
    "Day-care procedures with same-day discharge",
    "Personal follow-up until you fully recover",
  ],
};

export const SERVICES: IService[] = [
  { title: "Laparoscopic Surgery", description: "Keyhole procedures with smaller cuts, less pain and a quicker return to routine.", icon: Scan },
  { title: "Gallbladder Stones", description: "Laparoscopic cholecystectomy for gallstones and gallbladder infection.", icon: Activity },
  { title: "Hernia Repair", description: "Open and laparoscopic mesh repair for inguinal, umbilical and incisional hernias.", icon: ShieldPlus },
  { title: "Appendicitis", description: "Emergency and planned appendix removal, usually by keyhole surgery.", icon: Siren },
  { title: "Piles, Fissure & Fistula", description: "Modern day-care treatment for painful anorectal conditions.", icon: Bandage },
  { title: "Breast & Thyroid Lumps", description: "Careful evaluation, biopsy and surgery for breast and thyroid swellings.", icon: Ribbon },
  { title: "Lumps, Cysts & Lipoma", description: "Quick removal of skin and soft-tissue swellings under local anaesthesia.", icon: Scissors },
  { title: "Varicose Veins", description: "Assessment and surgical treatment of swollen, painful leg veins.", icon: Droplet },
  { title: "Diabetic Foot & Wound Care", description: "Treatment of ulcers, abscesses and non-healing wounds to prevent complications.", icon: Footprints },
];

export const SURGERY_STEPS: IStep[] = [
  { title: "Consultation", description: "Detailed examination and an honest discussion of whether you need surgery at all.", icon: ClipboardList },
  { title: "Tests & Diagnosis", description: "Only the scans and blood tests that matter, with results explained in plain language.", icon: Microscope },
  { title: "Surgery", description: "Performed at a well-equipped partner hospital, as day-care whenever possible.", icon: Hospital },
  { title: "Recovery & Follow-up", description: "Dressing, diet and activity guidance, with follow-up visits until you are fully healed.", icon: HeartHandshake },
];

export const TIME_SLOTS = ["10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM"];
