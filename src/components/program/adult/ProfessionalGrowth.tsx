import Image from "next/image";

export default function ProfessionalGrowth() {
  return (
    <section className="py-16 md:py-24 bg-secondary/50">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <Image
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=600&h=400&auto=format&fit=crop"
              alt="Person giving a presentation"
              width={600}
              height={400}
              className="rounded-lg shadow-xl"
              data-ai-hint="presentation professional"
            />
          </div>
          <div className="p-4">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Unlock Your Professional Potential</h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              Effective communication is key to career success. Whether you're aiming to lead a team, deliver compelling presentations, or simply express your ideas more clearly, our specialized programs can help.
            </p>
            <p className="mt-4 text-muted-foreground md:text-lg">
              We offer targeted therapy for public speaking, accent reduction, and improving overall communication clarity to help you achieve your professional aspirations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
