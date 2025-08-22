import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const featuredTestimonials = [
  {
    name: "J.F.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100&h=100&auto=format&fit=crop",
    hint: "woman smiling",
    quote:
      "Better Speech gave me the tools to confidently connect in interviews. The video dashboard made practicing easy and effective.",
  },
  {
    name: "M.K.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&h=100&auto=format&fit=crop",
    hint: "man professional",
    quote:
      "Our therapist was incredible. She found a way to make every session fun and engaging for our son. We've seen a world of difference in his communication.",
  },
  {
    name: "S.L.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&h=100&auto=format&fit=crop",
    hint: "woman portrait",
    quote:
      "The flexibility of online sessions was exactly what I needed. I could fit therapy into my busy schedule without any stress. Highly recommended for any working professional.",
  },
];

export default function FeaturedTestimonials() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">
            Shining Stories
          </h2>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {featuredTestimonials.map((testimonial, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card className="bg-card border-none shadow-none">
                    <CardContent className="flex flex-col items-center text-center p-6 gap-4">
                      <Avatar className="w-24 h-24 border-4 border-primary/20">
                        <AvatarImage src={testimonial.avatar} alt={`Photo of ${testimonial.name}`} data-ai-hint={testimonial.hint} />
                        <AvatarFallback>{testimonial.name}</AvatarFallback>
                      </Avatar>
                      <blockquote className="text-xl md:text-2xl font-light text-foreground max-w-2xl mx-auto">
                        "{testimonial.quote}"
                      </blockquote>
                      <cite className="font-bold font-headline text-lg not-italic">
                        - {testimonial.name}
                      </cite>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
