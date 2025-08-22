import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, MessageCircle, Briefcase, Brain } from "lucide-react";

const features = [
  {
    icon: <Target className="w-10 h-10 text-primary" />,
    title: "Goal-Oriented",
    description: "We focus on practical, real-world outcomes tailored to your career and life goals."
  },
  {
    icon: <MessageCircle className="w-10 h-10 text-primary" />,
    title: "Evidence-Based",
    description: "Utilizing proven techniques and strategies for effective and lasting results."
  },
  {
    icon: <Briefcase className="w-10 h-10 text-primary" />,
    title: "Discreet & Professional",
    description: "Confidential sessions that fit into your professional schedule seamlessly."
  },
  {
    icon: <Brain className="w-10 h-10 text-primary" />,
    title: "Cognitive Training",
    description: "Strengthening underlying cognitive skills that support communication."
  }
]

export default function AdultTherapyApproach() {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">
            A Practical, Goal-Driven Approach for Adults
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Our adult therapy programs are designed to be practical, evidence-based, and directly applicable to your daily life.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map(feature => (
                <Card key={feature.title} className="text-center items-center p-6 border-2 border-transparent hover:border-primary hover:shadow-lg transition-all duration-300">
                    <CardHeader className="p-0">
                        {feature.icon}
                    </CardHeader>
                    <CardContent className="p-0 mt-4">
                        <CardTitle className="text-xl font-headline">{feature.title}</CardTitle>
                        <p className="text-muted-foreground mt-2">{feature.description}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
      </div>
    </section>
  );
}
