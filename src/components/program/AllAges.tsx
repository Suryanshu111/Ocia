import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Baby, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function AllAges() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">
            Speech Therapy for All Ages
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="overflow-hidden group">
                <CardHeader className="p-0">
                    <Image src="https://images.unsplash.com/photo-1546015720-b6b79a194c6a?q=80&w=600&h=400&auto=format&fit=crop" width={600} height={400} alt="Child playing with blocks" className="group-hover:scale-105 transition-transform duration-300" data-ai-hint="child playing" />
                </CardHeader>
                <CardContent className="p-8 text-center">
                    <Baby className="w-12 h-12 text-primary mx-auto mb-4" />
                    <CardTitle className="text-2xl font-headline mb-2">Child Speech Therapy</CardTitle>
                    <CardDescription className="mb-6">Engaging, play-based therapy designed to help children find their voice and build confidence.</CardDescription>
                    <Button asChild>
                        <Link href="/program/child">Learn About Child Therapy</Link>
                    </Button>
                </CardContent>
            </Card>
            <Card className="overflow-hidden group">
                <CardHeader className="p-0">
                    <Image src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=600&h=400&auto=format&fit=crop" width={600} height={400} alt="Adult speaking confidently in a meeting" className="group-hover:scale-105 transition-transform duration-300" data-ai-hint="adult professional" />
                </CardHeader>
                <CardContent className="p-8 text-center">
                    <User className="w-12 h-12 text-primary mx-auto mb-4" />
                    <CardTitle className="text-2xl font-headline mb-2">Adult Speech Therapy</CardTitle>
                    <CardDescription className="mb-6">Personalized programs to help adults improve clarity, fluency, and communication skills for personal and professional growth.</CardDescription>
                    <Button asChild>
                        <Link href="/program/adult">Learn About Adult Therapy</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
      </div>
    </section>
  );
}
