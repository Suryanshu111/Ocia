import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ToyBrick, Puzzle, Paintbrush, Mic } from "lucide-react";

const features = [
  {
    icon: <ToyBrick className="w-10 h-10 text-primary" />,
    title: "Learning Through Play",
    description: "Using games and activities that children love to build essential speech and language skills."
  },
  {
    icon: <Puzzle className="w-10 h-10 text-primary" />,
    title: "Engaging Activities",
    description: "Interactive exercises and digital tools that keep children motivated and focused."
  },
  {
    icon: <Paintbrush className="w-10 h-10 text-primary" />,
    title: "Creative Expression",
    description: "Encouraging communication through storytelling, art, and imaginative play."
  },
  {
    icon: <Mic className="w-10 h-10 text-primary" />,
    title: "Building Confidence",
    description: "Creating a positive and supportive environment where every child feels successful."
  }
]

export default function PlayBasedTherapy() {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">
            Fun, and Engaging Therapy That Works
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            We believe that children learn best when they are having fun. Our play-based approach integrates therapy goals into enjoyable activities that feel like playtime.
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
