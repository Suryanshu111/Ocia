import CareersHero from "@/components/careers/CareersHero";
import WhyJoinUs from "@/components/careers/WhyJoinUs";
import OpenPositions from "@/components/careers/OpenPositions";
import PayStructure from "@/components/careers/PayStructure";
import ApplicationForm from "@/components/careers/ApplicationForm";
import FinalCTA from "@/components/careers/FinalCTA";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";

export default function CareersPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <CareersHero />
        <div className="container mx-auto">
          <WhyJoinUs />
          <OpenPositions />
          <PayStructure />
          <ApplicationForm />
          <FinalCTA />
        </div>
      </main>
      <Footer />
    </div>
  );
}
