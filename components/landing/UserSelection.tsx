import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, BriefcaseMedical, School, User } from "lucide-react";
import Link from "next/link";

const selectionData = [
  {
    icon: <BriefcaseMedical className="w-12 h-12 text-primary" />,
    title: "Speech Therapy for Children",
    description: "Play-based therapy to help your child communicate with confidence.",
    href: "/program/child",
  },
  {
    icon: <User className="w-12 h-12 text-primary" />,
    title: "Speech Therapy for Adults",
    description: "Personalized programs to improve speech, language, and fluency.",
    href: "/program/adult",
  },
  {
    icon: <School className="w-12 h-12 text-primary" />,
    title: "Speech Therapy for Schools",
    description: "Comprehensive solutions to support students and educators.",
    href: "/program/schools",
  },
];

export default function UserSelection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {selectionData.map((item) => (
            <Card
              key={item.title}
              className="flex flex-col text-center items-center p-8 transition-all duration-300 hover:scale-105 hover:shadow-xl shadow-lg border-transparent"
            >
              <CardHeader className="items-center">
                {item.icon}
                <CardTitle className="mt-4 text-2xl font-headline">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription className="text-base">
                  {item.description}
                </CardDescription>
              </CardContent>
              <Button asChild variant="ghost" className="mt-4 text-primary group">
                <Link href={item.href}>
                  Learn More <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
