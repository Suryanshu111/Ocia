import { Badge } from "@/components/ui/badge";

const conditions = [
  "Speech Delay",
  "Stuttering",
  "Lisp",
  "Autism Spectrum Disorder",
  "Aphasia",
  "Apraxia",
  "Accent Reduction",
  "Voice Disorders",
  "Social Communication",
  "Developmental Delays",
  "Reading & Writing",
  "Cognitive-Communication",
];

export default function Conditions() {
  return (
    <section className="py-16 md:py-24">
      <div className="container text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
          Conditions We Treat
        </h2>
        <p className="max-w-2xl mx-auto text-muted-foreground md:text-lg mb-8">
          Our certified speech-language pathologists are experienced in treating
          a wide range of communication disorders.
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
