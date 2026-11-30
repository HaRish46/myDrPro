import { MaxWidth } from "@/components/layout";
import { APP_NAME } from "@/lib/constants/home";

export function Footer() {
  return (
    <footer id="contact" className="mt-auto border-t border-border py-8">
      <MaxWidth className="flex flex-col items-center justify-between gap-2 text-sm text-muted-foreground sm:flex-row">
        <p>
          &copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved.
        </p>
        <p>Built with Next.js &amp; Tailwind CSS</p>
      </MaxWidth>
    </footer>
  );
}
