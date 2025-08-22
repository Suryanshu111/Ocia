import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

const mediaMentions = [
  {
    name: "Forbes",
    logoSrc: "https://placehold.co/150x50.png",
    headline: "The online speech therapy platform changing lives.",
    logoHint: "forbes logo",
  },
  {
    name: "USA Today",
    logoSrc: "https://placehold.co/150x50.png",
    headline: "Accessible speech therapy is finally here.",
    logoHint: "usa today logo",
  },
  {
    name: "Autism Mastermind",
    logoSrc: "https://placehold.co/150x50.png",
    headline: "A new era for autism communication support.",
    logoHint: "autism mastermind logo",
  },
];

export default function Media() {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">In the Media</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {mediaMentions.map((mention) => (
            <Card key={mention.name}>
              <CardContent className="p-6">
                <Image
                  src={mention.logoSrc}
                  alt={`${mention.name} logo`}
                  width={150}
                  height={50}
                  className="object-contain grayscale opacity-70 mb-4"
                  data-ai-hint={mention.logoHint}
                />
                <p className="font-semibold italic">"{mention.headline}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
