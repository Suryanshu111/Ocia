import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function ProgramHero() {
  return (
    <section className="py-20 md:py-32 bg-secondary/30">
      <div className="container grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col gap-6 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold font-headline text-foreground">
                The Better Speech Program
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
                The proven online speech therapy program for children and adults to reach their speech goals.
            </p>
            <div className="mt-4">
                <Button size="lg" asChild>
                    <Link href="/#evaluation-form">Get Free Evaluation</Link>
                </Button>
            </div>
        </div>
        <div>
            <Image
                src="https://images.unsplash.com/photo-1519340241574-2cec6a12a193?q=80&w=600&h=400&auto=format&fit=crop"
                alt="Therapist and child in a video call"
                width={600}
                height={400}
                className="rounded-lg shadow-xl mx-auto"
                data-ai-hint="therapist child video call"
            />
        </div>
      </div>
    </section>
  );
}
