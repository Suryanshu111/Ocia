import AdultCTA from "@/components/program/adult/AdultCTA";
import AdultConditions from "@/components/program/adult/AdultConditions";
import AdultTherapyApproach from "@/components/program/adult/AdultTherapyApproach";
import AdultTherapyHero from "@/components/program/adult/AdultTherapyHero";
import ProfessionalGrowth from "@/components/program/adult/ProfessionalGrowth";
import Footer from "@/components/landing/Footer";
import Header from "@/components/landing/Header";

export default function AdultTherapyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <AdultTherapyHero />
        <div className="container mx-auto">
          <AdultConditions />
          <AdultTherapyApproach />
          <ProfessionalGrowth />
          <AdultCTA />
        </div>
      </main>
      <Footer />
    </div>
  );
}
