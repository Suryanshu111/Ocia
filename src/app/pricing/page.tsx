import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import PricingHero from "@/components/pricing/PricingHero";
import PricingPlans from "@/components/pricing/PricingPlans";
import Insurance from "@/components/pricing/Insurance";
import Testimonials from "@/components/landing/Testimonials";
import FAQ from "@/components/pricing/FAQ";
import PricingCTA from "@/components/pricing/PricingCTA";

export default function PricingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <PricingHero />
        <div className="container mx-auto">
          <PricingPlans />
          <Insurance />
          <Testimonials />
          <FAQ />
          <PricingCTA />
        </div>
      </main>
      <Footer />
    </div>
  );
}
