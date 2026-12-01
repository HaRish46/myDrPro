import { TopBar } from "@/components/home/top-bar";
import { Navbar } from "@/components/home/navbar";
import { Hero } from "@/components/home/hero";
import { Services } from "@/components/home/services";
import { SurgeryJourney } from "@/components/home/surgery-journey";
import { DoctorProfile } from "@/components/home/doctor-profile";
import { Booking } from "@/components/home/booking";
import { Footer } from "@/components/home/footer";
import { PageContainer } from "@/components/layout";

export default function Home() {
  return (
    <PageContainer>
      <TopBar />
      <Navbar />
      <Hero />
      <Services />
      <SurgeryJourney />
      <DoctorProfile />
      <Booking />
      <Footer />
    </PageContainer>
  );
}
