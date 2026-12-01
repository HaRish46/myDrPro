import type { INavLink } from "@/types";

export const LOGIN_PATH = "/login";
export const PORTAL_PATH = "/portal";
export const PORTAL_IDLE_TIMEOUT_MS = 2 * 60 * 1000;

export const NAV_LINKS: INavLink[] = [
  { label: "Services", href: "#services" },
  { label: "Your Surgery", href: "#journey" },
  { label: "About Doctor", href: "#doctor" },
  { label: "Contact", href: "#book" },
];
