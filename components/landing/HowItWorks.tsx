
import { BrainCircuit, FileText, Users, Video } from "lucide-react";

const steps = [
  {
    icon: <FileText className="w-10 h-10 text-primary" />,
    title: "Free Evaluation",
    description: "Start with a free consultation to discuss your needs and goals.",
  },
  {
    icon: <Users className="w-10 h-10 text-primary" />,
    title: "Match with a Therapist",
    description: "We'll pair you with a specialized therapist who fits your needs perfectly.",
  },
  {
    icon: <Video className="w-10 h-10 text-primary" />,
    title: "Weekly Zoom Sessions",
    description: "Engage in convenient, one-on-one video sessions from your home.",
  },
  {
    icon: <BrainCircuit className="w-10 h-10 text-primary" />,
    title: "Ongoing Practice",
    description: "Access exercises and resources to practice between sessions.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">How It Works</h2>
          <p className="max-w-xl mx-auto text-muted-foreground md:text-lg mt-4">
            A simple, streamlined process to get you the help you need.
          </p>
        </div>
        <div className="relative">
            {/* Desktop Timeline */}
            <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-border"></div>
            
            <div className="grid md:grid-cols-4 gap-x-8 gap-y-12 relative">
                {steps.map((step, index) => (
                    <div key={step.title} className="flex flex-col items-center text-center">
                        {/* Circle and Number */}
                        <div className="relative mb-4 z-10">
                            <div className="w-24 h-24 rounded-full bg-secondary flex items-center justify-center border-4 border-card">
                                {step.icon}
                            </div>
                            <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg border-2 border-card">
                                {index + 1}
                            </div>
                        </div>
                        {/* Content */}
                        <h3 className="text-xl font-bold font-headline mb-2 mt-4">{step.title}</h3>
                        <p className="text-muted-foreground px-2">{step.description}</p>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
}
