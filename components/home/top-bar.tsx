import { Clock, Phone } from "lucide-react";
import { MaxWidth } from "@/components/layout";
import { CLINIC } from "@/lib/constants/home";

export function TopBar() {
  return (
    <div className="bg-brand-700 text-brand-50">
      <MaxWidth className="flex flex-wrap items-center justify-between gap-2 py-2 text-xs">
        <span className="flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5" /> {CLINIC.timings[0].days}: {CLINIC.timings[0].hours}
        </span>
        <a href={`tel:${CLINIC.phone}`} className="flex items-center gap-1.5 font-medium">
          <Phone className="h-3.5 w-3.5" /> {CLINIC.phone}
        </a>
      </MaxWidth>
    </div>
  );
}
