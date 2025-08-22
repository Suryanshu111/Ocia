import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import UserSelection from "@/components/landing/UserSelection";
import Conditions from "@/components/landing/Conditions";
import HowItWorks from "@/components/landing/HowItWorks";
import Comparison from "@/components/landing/Comparison";
import Testimonials from "@/components/landing/Testimonials";
import Media from "@/components/landing/Media";
import Newsletter from "@/components/landing/Newsletter";
import Footer from "@/components/landing/Footer";
import AIQA from "@/components/landing/AIQA";
import EvaluationForm from "@/components/landing/EvaluationForm";
import FeaturedTherapists from "@/components/landing/FeaturedTherapists";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow overflow-x-hidden">
        <Hero />
        <div className="container mx-auto mt-16">
          <UserSelection />
          <Conditions />
          <HowItWorks />
          <AIQA />
          <FeaturedTherapists />
          <Comparison />
          <Testimonials />
          <EvaluationForm />
          <Media />
          <Newsletter />
        </div>
      </main>
      <Footer />
    </div>
  );
}
