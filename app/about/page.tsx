import AboutHero from "@/components/about/AboutHero";
import CoreValues from "@/components/about/CoreValues";
import Hiring from "@/components/about/Hiring";
import Media from "@/components/about/Media";
import Mission from "@/components/about/Mission";
import Story from "@/components/about/Story";
import Team from "@/components/about/Team";
import Footer from "@/components/landing/Footer";
import Header from "@/components/landing/Header";
import Newsletter from "@/components/landing/Newsletter";
import Testimonials from "@/components/landing/Testimonials";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <AboutHero />
        <div className="container mx-auto">
          <Mission />
          <Story />
          <CoreValues />
          <Team />
          <Hiring />
          <Media />
          <Testimonials />
          <Newsletter />
        </div>
      </main>
      <Footer />
    </div>
  );
}
