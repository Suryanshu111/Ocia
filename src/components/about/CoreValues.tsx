import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Handshake, Lightbulb, Rocket, Gift } from "lucide-react";

const values = [
  {
    icon: <Handshake className="w-10 h-10 text-primary" />,
    title: "Collaborate",
  },
  {
    icon: <Lightbulb className="w-10 h-10 text-primary" />,
    title: "Innovate",
  },
  {
    icon: <Rocket className="w-10 h-10 text-primary" />,
    title: "Endless Improvement",
  },
  {
    icon: <Gift className="w-10 h-10 text-primary" />,
    title: "Give Back",
  },
];

export default function CoreValues() {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">
            What We Believe In
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value) => (
            <Card key={value.title} className="text-center p-6">
                <CardHeader className="p-0 items-center">
                    {value.icon}
                </CardHeader>
                <CardContent className="p-0 mt-4">
                    <CardTitle className="text-xl font-headline">{value.title}</CardTitle>
                </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
