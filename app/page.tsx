import { Navbar } from "@/components/home/navbar";
import { Hero } from "@/components/home/hero";
import { Features } from "@/components/home/features";
import { Footer } from "@/components/home/footer";
import { PageContainer } from "@/components/layout";

export default function Home() {
  return (
    <PageContainer>
      <Navbar />
      <Hero />
      <Features />
      <Footer />
    </PageContainer>
  );
}
