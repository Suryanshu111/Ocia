
"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useRole } from "@/hooks/use-role";

export default function Hero() {
  const { user, loading } = useRole();

  return (
    <section className="w-full py-20 md:py-32 flex items-center justify-center text-center text-foreground bg-background">
      <div className="container flex flex-col items-center gap-6 animate-fade-in-up">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-headline tracking-tight text-shadow-sm">
          Online Speech Therapy – <br />
          <span className="bg-gradient-to-r from-primary to-blue-400 text-transparent bg-clip-text">
            You Deserve to be Understood!
          </span>
        </h1>
        <p className="max-w-xl text-lg md:text-xl text-foreground/90">
          Get convenient, affordable & effective speech therapy from the comfort
          of your home.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" asChild>
            <Link href="/#evaluation-form">Get Free Evaluation</Link>
          </Button>
          {!loading && !user && (
            <Button size="lg" variant="secondary" asChild>
              <Link href="/login">Login</Link>
            </Button>
          )}
        </div>
        <div className="flex items-center gap-2 justify-center mt-4">
          <Badge
            variant="outline"
            className="text-base py-2 px-4 rounded-full border-2 border-primary/50 bg-background/50 backdrop-blur-sm"
          >
            <span className="font-bold mr-2">Excellent</span>
            <div className="flex items-center gap-1 text-yellow-400">
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
            </div>
            <span className="ml-2">4.8/5 from 4,000+ reviews</span>
          </Badge>
        </div>
      </div>
    </section>
  );
}
