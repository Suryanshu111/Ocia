import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function AboutHero() {
  return (
    <section className="py-20 md:py-32 bg-secondary/50">
      <div className="container grid md:grid-cols-2 gap-12 items-center px-4">
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-bold font-headline text-foreground">
            Empowering Every Voice
          </h1>
          <p className="mt-4 max-w-xl mx-auto md:mx-0 text-lg md:text-xl text-muted-foreground">
            Our vision is to enable every voice to reach its full potential.
          </p>
          <div className="mt-8">
            <Button size="lg" asChild>
              <Link href="/#evaluation-form">Get Free Evaluation</Link>
            </Button>
          </div>
        </div>
        <div className="relative">
          <Image
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=600&h=400&auto=format&fit=crop"
            alt="Diverse group of people collaborating"
            width={600}
            height={400}
            className="rounded-lg shadow-xl"
            data-ai-hint="collaboration empowerment"
          />
        </div>
      </div>
    </section>
  );
}
