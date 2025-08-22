import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function ChildTherapyHero() {
  return (
    <section className="py-20 md:py-32 bg-secondary/30">
      <div className="container grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col gap-6 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold font-headline text-foreground">
                Child Speech Therapy
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
                Fun, engaging, and effective therapy to help your child thrive.
            </p>
            <div className="mt-4">
                <Button size="lg" asChild>
                    <Link href="/#evaluation-form">Get a Free Evaluation</Link>
                </Button>
            </div>
        </div>
        <div>
            <Image
                src="https://images.unsplash.com/photo-1596439345248-261a8f2c3003?q=80&w=600&h=400&auto=format&fit=crop"
                alt="Child smiling during an online class"
                width={600}
                height={400}
                className="rounded-lg shadow-xl mx-auto"
                data-ai-hint="child smiling online class"
            />
        </div>
      </div>
    </section>
  );
}
