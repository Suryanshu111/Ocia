import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function CareersHero() {
  return (
    <section className="py-20 md:py-32 bg-secondary/50">
      <div className="container text-center max-w-4xl">
        <h1 className="text-4xl md:text-6xl font-bold font-headline text-foreground">
          Join Ocia & Create Your Own Online Speech Therapy Practice
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
          Flexible hours. No office. No overhead. Just you and your passion for therapy.
        </p>
        <div className="mt-8">
          <Button size="lg" asChild>
            <Link href="#application-form">Apply to Join</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
