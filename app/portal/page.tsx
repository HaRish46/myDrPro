import { Heart, LogOut } from "lucide-react";
import { redirect } from "next/navigation";
import { BirthdayCake } from "@/components/wishes/birthday-cake";
import { FloatingHearts } from "@/components/wishes/floating-hearts";
import { LoveLetter } from "@/components/wishes/love-letter";
import { PhotoGallery } from "@/components/wishes/photo-gallery";
import { PromiseNote } from "@/components/wishes/promise-note";
import { Reasons } from "@/components/wishes/reasons";
import { SessionGuard } from "@/components/wishes/session-guard";
import { SurpriseIntro } from "@/components/wishes/surprise-intro";
import { WishesHero } from "@/components/wishes/wishes-hero";
import { WISHES } from "@/lib/constants/wishes";
import { signOut } from "@/lib/wishes/actions";
import { LOGIN_PATH } from "@/lib/constants/navigation";
import { isWishesUnlocked } from "@/lib/wishes/auth";

export default async function PortalPage() {
  if (!(await isWishesUnlocked())) redirect(LOGIN_PATH);

  return (
    <main className="relative overflow-hidden bg-gradient-to-b from-blush-100 via-blush-50 to-white">
      <SessionGuard />
      <SurpriseIntro />
      <FloatingHearts />
      <WishesHero />
      <LoveLetter />
      <PhotoGallery />
      <Reasons />
      <BirthdayCake />
      <PromiseNote />
      <footer className="relative flex flex-col items-center gap-4 px-6 pb-16 pt-8 text-center">
        <p className="flex items-center gap-2 font-script text-4xl text-brand-800">
          With love, always <Heart className="h-6 w-6 fill-blush-400 text-blush-400" />
        </p>
        <p className="text-xs text-slate-400">Made only for my Bangaram {WISHES.fullName}</p>
        <form action={signOut}>
          <button type="submit" className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-brand-700">
            <LogOut className="h-3 w-3" /> Sign out
          </button>
        </form>
      </footer>
    </main>
  );
}
