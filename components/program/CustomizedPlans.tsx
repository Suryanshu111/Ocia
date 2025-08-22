import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Speech, Heart, BarChart } from "lucide-react";

const features = [
  {
    icon: <Calendar className="w-10 h-10 text-primary" />,
    title: "Tailored Schedules",
    description: "Flexible session scheduling to fit your life."
  },
  {
    icon: <Speech className="w-10 h-10 text-primary" />,
    title: "Personalized Content",
    description: "Activities and exercises designed for your specific needs."
  },
  {
    icon: <Heart className="w-10 h-10 text-primary" />,
    title: "Empathetic Approach",
    description: "Therapy that is engaging, fun, and builds confidence."
  },
  {
    icon: <BarChart className="w-10 h-10 text-primary" />,
    title: "Trackable Progress",
    description: "Clear goals and milestones to monitor your journey."
  }
]

export default function CustomizedPlans() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">
            Better Speech Creates a Personalized Therapy Program Just For You
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Your therapist will evaluate your needs and create a tailored plan that’s both effective and engaging. We believe a personal touch makes all the difference in achieving your goals.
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
