import { Badge } from "@/components/ui/badge";

const conditions = [
  "Stuttering & Fluency",
  "Aphasia (Post-Stroke)",
  "Accent Reduction",
  "Public Speaking",
  "Voice Disorders",
  "Cognitive-Communication",
  "Social Communication",
  "Traumatic Brain Injury (TBI)",
];

export default function AdultConditions() {
  return (
    <section className="py-16 md:py-24">
      <div className="container text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
          Areas We Address for Adults
        </h2>
        <p className="max-w-2xl mx-auto text-muted-foreground md:text-lg mb-8">
          Our therapists specialize in a wide range of adult communication challenges, helping you achieve your personal and professional goals.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {conditions.map((condition) => (
            <Badge
              key={condition}
              variant="secondary"
              className="text-base md:text-lg px-6 py-3 rounded-full"
            >
              {condition}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
}
