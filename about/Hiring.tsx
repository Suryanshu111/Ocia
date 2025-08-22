import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import Link from "next/link";

const benefits = [
    "Flexible schedule",
    "Competitive pay",
    "No admin work",
    "Ongoing training",
]

export default function Hiring() {
  return (
    <section className="py-16 md:py-24">
      <div className="container max-w-4xl">
        <Card className="shadow-lg bg-secondary/30">
            <div className="p-8 flex flex-col items-center text-center">
                <h2 className="text-3xl md:text-4xl font-bold font-headline">We're Hiring</h2>
                <p className="mt-4 text-muted-foreground max-w-xl">
                    We are looking for licensed SLPs to join our team and help us make a difference.
                </p>
                <ul className="mt-6 space-y-3 inline-flex flex-col items-start">
                    {benefits.map(benefit => (
                        <li key={benefit} className="flex items-center gap-2">
                            <CheckCircle className="w-5 h-5 text-primary" />
                            <span>{benefit}</span>
                        </li>
                    ))}
                </ul>
                <Button size="lg" className="mt-8" asChild>
                  <Link href="/careers">Join Our Team</Link>
                </Button>
            </div>
        </Card>
      </div>
    </section>
  );
}
