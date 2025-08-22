import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export default function ReviewsHero() {
  return (
    <section className="relative py-20 md:py-32 bg-secondary/50 overflow-hidden">
      <div className="absolute inset-0">
        <div className="relative w-full h-full">
          <Image
            src="https://images.unsplash.com/photo-1590203923282-5c0c45661332?q=80&w=1920&auto=format&fit=crop"
            alt="Happy family laughing together"
            className="object-cover opacity-10"
            data-ai-hint="happy family background"
            fill
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
      </div>
      <div className="container relative text-center">
        <h1 className="text-4xl md:text-6xl font-bold font-headline text-foreground">
          See Why Families Love Us
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
          Hear directly from the people whose lives have been changed through
          Ocia.
        </p>
        <div className="mt-8">
          <Button size="lg" asChild>
            <Link href="/#evaluation-form">Start with a Free Evaluation</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
