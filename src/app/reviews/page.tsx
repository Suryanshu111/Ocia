import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import ReviewsHero from "@/components/reviews/ReviewsHero";
import TherapistReviews from "@/components/reviews/TherapistReviews";
import ProgramReviews from "@/components/reviews/ProgramReviews";
import FeaturedTestimonials from "@/components/reviews/FeaturedTestimonials";
import ReviewsCTA from "@/components/reviews/ReviewsCTA";

export default function ReviewsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <ReviewsHero />
        <div className="container mx-auto">
          <FeaturedTestimonials />
          <TherapistReviews />
          <ProgramReviews />
          <ReviewsCTA />
        </div>
      </main>
      <Footer />
    </div>
  );
}
