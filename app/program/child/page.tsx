import ChildCTA from "@/components/program/child/ChildCTA";
import ChildConditions from "@/components/program/child/ChildConditions";
import ChildTherapyHero from "@/components/program/child/ChildTherapyHero";
import ParentInvolvement from "@/components/program/child/ParentInvolvement";
import PlayBasedTherapy from "@/components/program/child/PlayBasedTherapy";
import Footer from "@/components/landing/Footer";
import Header from "@/components/landing/Header";

export default function ChildTherapyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <ChildTherapyHero />
        <div className="container mx-auto">
          <ChildConditions />
          <PlayBasedTherapy />
          <ParentInvolvement />
          <ChildCTA />
        </div>
      </main>
      <Footer />
    </div>
  );
}
