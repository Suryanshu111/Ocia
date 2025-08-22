
"use client";

import TherapistList from "@/components/booking/TherapistList";
import { Button } from "../ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function FeaturedTherapists() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">
            Meet Our Expert Therapists
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground md:text-lg mt-4">
            Our team of licensed and certified speech-language pathologists is
            dedicated to your success.
          </p>
        </div>
        <TherapistList limit={3} />
        <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
                <Link href="/book-session">
                    View All Therapists
                    <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
