import Navbar                from "@/components/Navbar";
import Hero                  from "@/components/Hero";
import StatsBar              from "@/components/StatsBar";
import PersonalityTypes      from "@/components/PersonalityTypes";
import ReportFeatures        from "@/components/ReportFeatures";
import ScientificallyValidated from "@/components/ScientificallyValidated";
import { Clients, HowItWorks } from "@/components/ClientsAndHow";
import Testimonials          from "@/components/Testimonials";
import FAQ                   from "@/components/FAQ";
import Articles              from "@/components/Articles";
import Footer                from "@/components/Footer";

export default function Home() {
  return (
    <>
      
      <main>
      <Navbar />
        <Hero />
        <StatsBar />
        <PersonalityTypes />
        <ReportFeatures />
        <ScientificallyValidated />
        <Clients />
        <HowItWorks />
        <Testimonials />
        <FAQ />
        <Articles />
      </main>
      <Footer />
    </>
  );
}
