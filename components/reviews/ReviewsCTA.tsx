import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ReviewsCTA() {
  return (
    <section className="py-20 md:py-32 bg-primary/10">
      <div className="container text-center max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
          Ready to Start? Schedule a Free Evaluation with a Licensed Speech
          Therapist
        </h2>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            asChild
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <Link href="/#evaluation-form">Get Free Evaluation</Link>
          </Button>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/about#team">Meet Our Therapists</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
