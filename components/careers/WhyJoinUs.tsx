import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Clock, DollarSign, Heart, Video, HandHeart } from "lucide-react";

const benefits = [
  {
    icon: <Users className="w-10 h-10 text-primary" />,
    title: "Constant Client Flow",
    description: "We bring hundreds of clients every day, so you can focus on therapy, not marketing."
  },
  {
    icon: <Clock className="w-10 h-10 text-primary" />,
    title: "Total Flexibility",
    description: "Set your own schedule. Take on as many or as few clients as you wish."
  },
  {
    icon: <DollarSign className="w-10 h-10 text-primary" />,
    title: "Competitive Pay",
    description: "Earn $55–$70/hour plus compensation for indirect time."
  },
  {
    icon: <Heart className="w-10 h-10 text-primary" />,
    title: "Focus on Therapy",
    description: "We handle clients, billing & support so you can focus on what you do best: providing care."
  },
  {
    icon: <Video className="w-10 h-10 text-primary" />,
    title: "Free HIPAA-Compliant Zoom",
    description: "Get a professional, secure video conferencing tool, a $2,400/year value, included."
  },
  {
    icon: <HandHeart className="w-10 h-10 text-primary" />,
    title: "Meaningful Work",
    description: "Support underprivileged kids through our Speech-for-Good initiative."
  }
];

export default function WhyJoinUs() {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Why Join Ocia?</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit) => (
            <Card key={benefit.title} className="text-center items-center p-6 border-2 border-transparent hover:border-primary/50 hover:shadow-lg transition-all">
                <CardHeader className="p-0 items-center">
                    {benefit.icon}
                </CardHeader>
                <CardContent className="p-0 mt-4">
                    <CardTitle className="text-xl font-headline mb-2">{benefit.title}</CardTitle>
                    <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
