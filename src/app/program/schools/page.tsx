import Footer from "@/components/landing/Footer";
import Header from "@/components/landing/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

function SchoolsHero() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col gap-6 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold font-headline text-foreground">
            Speech Therapy for Schools
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground">
            Flexible, compliant, and effective teletherapy solutions to support your students and staff.
          </p>
          <div className="mt-4">
            <Button size="lg" asChild>
              <Link href="/#contact">Request a Demo</Link>
            </Button>
          </div>
        </div>
        <div className="flex justify-center">
          <Image
            src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=600&h=400&auto=format&fit=crop"
            alt="Students in a classroom"
            width={600}
            height={400}
            className="rounded-lg shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}

function SchoolSolutions() {
  const solutions = [
    { title: "Direct Therapy", description: "One-on-one and group sessions with certified SLPs." },
    { title: "Assessments", description: "Comprehensive evaluations and detailed reporting." },
    { title: "IEP Support", description: "Attendance at meetings and goal development." },
    { title: "Caseload Management", description: "Support for overflow and hard-to-fill positions." },
  ];

  return (
    <section className="py-16 md:py-24 bg-secondary/10">
      <div className="container px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">
            Comprehensive Solutions for Your District
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            We provide a full suite of services to seamlessly integrate with your school's special education program.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
          {solutions.map((solution) => (
            <Card key={solution.title} className="text-center flex flex-col h-full">
              <CardHeader>
                <CardTitle>{solution.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{solution.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function BenefitsSection() {
  const benefits = [
    "Access to a nationwide network of licensed SLPs",
    "HIPAA and FERPA compliant platform",
    "Reduce administrative overhead and costs",
    "Increase student engagement with interactive tools",
    "Flexible service delivery models (remote, hybrid)",
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <Image
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=600&h=400&auto=format&fit=crop"
              alt="Teachers collaborating"
              width={600}
              height={400}
              className="rounded-lg shadow-xl"
            />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Why Partner with Ocia?</h2>
            <ul className="mt-6 space-y-4">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function SchoolsCTA() {
  return (
    <section className="py-16 md:py-24 bg-secondary/10">
      <div className="container px-4 text-center max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
          Enhance Your School's Speech Therapy Program
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
          Let's discuss how we can support your students' success.
        </p>
        <div className="mt-8">
          <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="/#contact">Contact Our Schools Team</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export default function SchoolsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <SchoolsHero />
        <SchoolSolutions />
        <BenefitsSection />
        <SchoolsCTA />
      </main>
      <Footer />
    </div>
  );
}
