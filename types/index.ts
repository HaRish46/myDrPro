import type { LucideIcon } from "lucide-react";

export interface INavLink {
  label: string;
  href: string;
}

export interface IService {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface IStep {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface IQualification {
  year: string;
  title: string;
  place: string;
}

export interface ITiming {
  days: string;
  hours: string;
}
