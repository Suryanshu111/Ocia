import ProgramHero from "@/components/program/ProgramHero";
import CustomizedPlans from "@/components/program/CustomizedPlans";
import HowItWorks from "@/components/program/HowItWorks";
import AllAges from "@/components/program/AllAges";
import FollowUp from "@/components/program/FollowUp";
import FinalCTA from "@/components/program/FinalCTA";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";

export default function ProgramPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <ProgramHero />
        <div className="container mx-auto">
          <CustomizedPlans />
          <HowItWorks />
          <AllAges />
          <FollowUp />
          <FinalCTA />
        </div>
      </main>
      <Footer />
    </div>
  );
}
