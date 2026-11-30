import type { LucideIcon } from "lucide-react";

export interface INavLink {
  label: string;
  href: string;
}

export interface IFeature {
  title: string;
  description: string;
  icon: LucideIcon;
}
