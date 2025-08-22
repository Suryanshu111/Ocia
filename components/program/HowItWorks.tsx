
import { Award, BarChart, Calendar, Medal, ToyBrick, Video } from "lucide-react";

const steps = [
    {
      icon: <Calendar className="w-12 h-12 text-accent-foreground" />,
      title: "Your First Session Sets You on the Path",
      description: "Meet your therapist, set goals, and understand your plan. Adults get milestones, while kids get coaching and badges!"
    },
    {
      icon: <Video className="w-12 h-12 text-accent-foreground" />,
      title: "Weekly Zoom Sessions",
      description: "Engaging one-on-one video therapy with interactive games, printable materials, and session notes."
    },
    {
      icon: <ToyBrick className="w-12 h-12 text-accent-foreground" />,
      title: "Practice Between Sessions",
      description: "Access customized, age-appropriate exercises and gamified learning to reinforce skills."
    },
    {
      icon: <BarChart className="w-12 h-12 text-accent-foreground" />,
      title: "Success Chart Visualization",
      description: "Track your improvements on your dashboard with visual progress charts and unlock badges at each milestone."
    },
    {
      icon: <Medal className="w-12 h-12 text-accent-foreground" />,
      title: "Track Progress on Your Member Dashboard",
      description: "View therapist notes, reports, and goals. Dedicated views for both parents and children."
    },
    {
      icon: <Award className="w-12 h-12 text-accent-foreground" />,
      title: "Celebrate Reaching Your Goal!",
      description: "Unlock your final virtual badge and download a signed certificate to celebrate your success."
    }
  ];
  
  export default function HowItWorks() {
    return (
      <section className="py-16 md:py-24 bg-secondary/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">How Our Program Works</h2>
          </div>
          <div className="relative">
            {/* Desktop Timeline */}
            <div className="hidden md:block absolute top-0 left-1/2 w-0.5 h-full bg-border -translate-x-1/2"></div>
            <div className="hidden md:block space-y-12">
              {steps.map((step, index) => (
                <div key={step.title} className="grid md:grid-cols-2 gap-4 md:gap-8 items-center group">
                  <div className={`flex items-center gap-4 ${index % 2 === 0 ? 'md:order-1' : 'md:order-2 md:text-right md:flex-row-reverse'}`}>
                    <div className="relative flex-shrink-0">
                        <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-primary rounded-full -translate-x-1/2 -translate-y-1/2 group-hover:scale-125 transition-transform duration-300"></div>
                        <div className="relative bg-accent p-4 rounded-full">
                        {step.icon}
                        </div>
                    </div>
                    <h3 className="text-xl font-bold font-headline">{step.title}</h3>
                  </div>
                  <div className={`p-6 rounded-lg bg-card shadow-md ${index % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
            {/* Mobile View */}
            <div className="md:hidden space-y-8">
                {steps.map(step => (
                    <div key={step.title} className="flex gap-4 items-start">
                        <div className="relative mt-1">
                             <div className="bg-accent p-3 rounded-full">
                                {step.icon}
                             </div>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold font-headline">{step.title}</h3>
                            <p className="text-muted-foreground mt-1">{step.description}</p>
                        </div>
                    </div>
                ))}
            </div>
          </div>
        </div>
      </section>
    );
  }
