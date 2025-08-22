import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function PricingCTA() {
  return (
    <section className="py-20 md:py-32 bg-primary/10">
      <div className="container text-center max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
          Ready to Start Your Journey?
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
          Take the first step towards clearer communication today.
        </p>
        <div className="mt-8">
          <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="/#evaluation-form">Get Free Evaluation</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
