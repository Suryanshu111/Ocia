"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "../ui/button";

const reviews = [
  {
    initials: "J.F.",
    avatar: "https://images.unsplash.com/photo-1520466809213-7b9a56adcd45?q=80&w=100&h=100&auto=format&fit=crop",
    hint: "woman professional",
    review:
      "The platform is so intuitive. Scheduling sessions and accessing resources was a breeze. It made the whole therapy process feel seamless and organized.",
  },
  {
    initials: "K.L.",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=100&h=100&auto=format&fit=crop",
    hint: "man smiling",
    review:
      "I loved the progress tracking tools. Seeing the visual charts of my improvement on the dashboard was incredibly motivating and helped me stay on track.",
  },
  {
    initials: "P.M.",
    avatar: "https://images.unsplash.com/photo-1549492423-400259a5e551?q=80&w=100&h=100&auto=format&fit=crop",
    hint: "parent with child",
    review:
      "As a parent, the dashboard was a lifesaver. I could easily see the therapist's notes and my child's goals. The separate view for my child with badges was a brilliant touch!",
  },
  {
    initials: "D.S.",
    avatar: "https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?q=80&w=100&h=100&auto=format&fit=crop",
    hint: "person on laptop",
    review:
        "The quality of the video resources and practice exercises is top-notch. They are engaging and directly relevant to the skills we were working on.",
  },
  {
    initials: "T.G.",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=100&h=100&auto=format&fit=crop",
    hint: "professional person",
    review: "From the easy sign-up to the final certificate, the entire program experience was smooth and professional. It exceeded all my expectations."
  }
];

export default function ProgramReviews() {
  const [visibleReviews, setVisibleReviews] = useState(3);
  
  const loadMore = () => {
    setVisibleReviews(prev => prev + 3);
  };

  return (
    <section className="py-16 md:py-24 bg-secondary/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">
            Reviews on Our Program
          </h2>
          <p className="text-muted-foreground md:text-lg mt-2">
            Clients appreciate the ease, effectiveness, and design of our platform.
          </p>
        </div>
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.slice(0, visibleReviews).map((review, index) => (
            <Card key={index} className="h-full flex flex-col">
              <CardContent className="flex flex-col items-center text-center p-6 gap-4 flex-grow">
                <Avatar className="w-20 h-20">
                  <AvatarImage src={review.avatar} alt={`Photo of ${review.initials}`} data-ai-hint={review.hint} />
                  <AvatarFallback>{review.initials}</AvatarFallback>
                </Avatar>
                <p className="text-muted-foreground flex-grow">"{review.review}"</p>
                <p className="font-bold font-headline text-lg">- {review.initials}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        {visibleReviews < reviews.length && (
            <div className="text-center mt-12">
                <Button onClick={loadMore} size="lg">Load More</Button>
            </div>
        )}
      </div>
    </section>
  );
}
