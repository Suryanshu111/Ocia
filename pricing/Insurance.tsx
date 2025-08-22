import { Button } from "@/components/ui/button";
import Image from "next/image";

const insurers = [
    { name: "Medicare Advantage", logo: "https://placehold.co/150x50.png", hint: "medicare logo" },
    { name: "HSA/FSA", logo: "https://placehold.co/150x50.png", hint: "hsa fsa logo" },
    { name: "Major Insurers", logo: "https://placehold.co/150x50.png", hint: "insurance company logo" },
]

export default function Insurance() {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-headline">
              Insurance & Financial Aid
            </h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              We believe everyone deserves access to quality speech therapy. We accept Medicare Advantage, HSA/FSA cards, and work with many major insurers. Financial aid is also available for those who qualify.
            </p>
            <Button size="lg" className="mt-8">
              Apply for Financial Aid
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {insurers.map(insurer => (
                <div key={insurer.name} className="flex flex-col items-center justify-center p-4 bg-secondary/30 rounded-lg">
                    <Image src={insurer.logo} alt={`${insurer.name} logo`} width={120} height={40} className="grayscale opacity-80" data-ai-hint={insurer.hint}/>
                    <p className="mt-2 text-sm font-medium text-muted-foreground">{insurer.name}</p>
                </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
