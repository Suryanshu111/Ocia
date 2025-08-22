import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Sierra",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=100&h=100&auto=format&fit=crop",
    quote:
      "The progress my son has made is incredible. His therapist is patient, engaging, and has truly connected with him. Online therapy has been a game-changer for our family.",
    hint: "woman smiling"
  },
  {
    name: "Ken",
    image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=100&h=100&auto=format&fit=crop",
    quote:
      "I was skeptical about online therapy for my stutter, but Ocia proved me wrong. My confidence has skyrocketed, and the convenience is unbeatable. Highly recommend!",
    hint: "man professional"
  },
  {
    name: "Cara",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=100&h=100&auto=format&fit=crop",
    quote:
      "After my stroke, I struggled with aphasia. My therapist at Ocia has been instrumental in my recovery. The personalized exercises have made a huge difference.",
    hint: "woman portrait"
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">
            Why People Love Us
          </h2>
          <p className="max-w-xl mx-auto text-muted-foreground md:text-lg mt-4">
            Hear what people are saying about their experience with Ocia.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="h-full">
                    <CardContent className="flex flex-col items-center text-center justify-center p-6 gap-4">
                      <Avatar className="w-20 h-20">
                        <AvatarImage src={testimonial.image} alt={`Photo of ${testimonial.name}`} data-ai-hint={testimonial.hint} />
                        <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <p className="text-muted-foreground italic">
                        "{testimonial.quote}"
                      </p>
                      <span className="font-bold font-headline text-lg">
                        - {testimonial.name}
                      </span>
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
