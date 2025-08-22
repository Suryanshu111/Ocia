import Image from "next/image";

export default function Story() {
  return (
    <section className="py-16 md:py-24 bg-secondary/50">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <Image
              src="https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?q=80&w=600&h=400&auto=format&fit=crop"
              alt="Founders of the company"
              width={600}
              height={400}
              className="rounded-lg shadow-xl"
              data-ai-hint="company founders"
            />
          </div>
          <div className="p-4">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Our Story</h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              Ocia was born out of a personal struggle to find accessible and affordable speech therapy for a loved one. We realized that countless families faced similar hurdles—long waiting lists, high costs, and inconvenient appointments.
            </p>
            <p className="mt-4 text-muted-foreground md:text-lg">
              Driven by a passion to help, we assembled a team of expert therapists and technologists to build a better way. Today, Ocia has improved thousands of lives by connecting people with the care they need, whenever and wherever they need it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
