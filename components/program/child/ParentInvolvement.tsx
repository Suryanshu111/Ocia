import Image from "next/image";
import { CheckCircle } from "lucide-react";

export default function ParentInvolvement() {
  return (
    <section className="py-16 md:py-24 bg-secondary/50">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <Image
              src="https://images.unsplash.com/photo-1549492423-400259a5e551?q=80&w=600&h=400&auto=format&fit=crop"
              alt="Parent and child reading a book together"
              width={600}
              height={400}
              className="rounded-lg shadow-xl"
              data-ai-hint="parent child reading"
            />
          </div>
          <div className="p-4">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Partnering With Parents</h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
                You are your child's most important teacher. We empower parents by providing strategies, resources, and continuous support to ensure progress extends beyond our sessions.
            </p>
            <ul className="mt-6 space-y-3">
                <li className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-primary" />
                    <span>Regular progress updates and meetings.</span>
                </li>
                <li className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-primary" />
                    <span>Access to a resource library for parents.</span>
                </li>
                <li className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-primary" />
                    <span>Guidance on incorporating practice at home.</span>
                </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
