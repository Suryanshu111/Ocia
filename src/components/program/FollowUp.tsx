import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import Link from "next/link";

export default function FollowUp() {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container max-w-4xl">
        <Card className="bg-secondary/30 p-8 md:p-12 text-center shadow-lg">
          <Badge variant="secondary" className="mb-4">Long-Term Success</Badge>
          <h2 className="text-3xl md:text-4xl font-bold font-headline">
            Continued Support for Lasting Confidence
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg max-w-2xl mx-auto">
            Your journey doesn't have to end once you've met your goals. We offer follow-up programs and refresher sessions to ensure your progress sticks and your confidence continues to grow.
          </p>
          <ul className="mt-6 inline-flex flex-col items-start gap-3 text-left">
            <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary"/><span>Speech Maintenance Sessions</span></li>
            <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary"/><span>Advanced Skill Workshops</span></li>
            <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary"/><span>Access to Alumni Community</span></li>
          </ul>
          <div className="mt-8">
            <Button size="lg" variant="outline" asChild>
                <Link href="/#contact">Ask About Follow-Ups</Link>
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
}
