"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Star, ThumbsUp } from "lucide-react";
import { Button } from "../ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const reviews = [
  {
    initials: "J.F.",
    therapist: "Jane Doe",
    date: "Jul 25, 2025",
    rating: 5,
    review:
      "Jane was an enthusiastic and effective therapist. She helped me build confidence and improve vocal tone, which allowed me to excel at networking events.",
  },
  {
    initials: "A.B.",
    therapist: "John Smith",
    date: "Jul 22, 2025",
    rating: 5,
    review:
      "John's approach with my son was fantastic. He used play-based activities that kept him engaged and motivated. His progress has been remarkable.",
  },
  {
    initials: "C.D.",
    therapist: "Emily White",
    date: "Jul 20, 2025",
    rating: 4,
    review:
      "Emily is very knowledgeable and patient. She provided great strategies for managing my stutter. The online format was very convenient.",
  },
  {
    initials: "E.F.",
    therapist: "Jane Doe",
    date: "Jul 18, 2025",
    rating: 5,
    review:
      "A wonderful experience. Jane is a true professional who genuinely cares about her clients' success. I felt supported throughout my entire journey.",
  },
  {
    initials: "G.H.",
    therapist: "Michael Brown",
    date: "Jul 15, 2025",
    rating: 5,
    review: "Our daughter loves her sessions with Michael. He makes learning fun, and her speech has improved so much in just a few months.",
  },
  {
    initials: "I.J.",
    therapist: "John Smith",
    date: "Jul 12, 2025",
    rating: 5,
    review: "I can't thank John enough. He helped me recover my speech after a medical issue with incredible skill and compassion. Life-changing.",
  },
];

export default function TherapistReviews() {
  const [visibleReviews, setVisibleReviews] = useState(4);

  const loadMore = () => {
    setVisibleReviews((prev) => prev + 4);
  };

  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">
            Reviews on Our Therapists
          </h2>
          <p className="text-muted-foreground md:text-lg mt-2">
            See what our clients are saying about our dedicated team of speech-language pathologists.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 mb-8 justify-center">
          <Select>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by Therapist" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="jane-doe">Jane Doe</SelectItem>
              <SelectItem value="john-smith">John Smith</SelectItem>
              <SelectItem value="emily-white">Emily White</SelectItem>
              <SelectItem value="michael-brown">Michael Brown</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by Date" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="oldest">Oldest First</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by Length" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="short">Short</SelectItem>
              <SelectItem value="detailed">Detailed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.slice(0, visibleReviews).map((review, index) => (
            <Card key={index} className="flex flex-col bg-background">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl font-headline">{review.initials}</CardTitle>
                    <p className="text-sm text-muted-foreground">re: {review.therapist}</p>
                  </div>
                  <div className="flex items-center gap-1 text-primary">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                    {[...Array(5-review.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-muted-foreground/50" />
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground italic">"{review.review}"</p>
                <p className="text-sm text-muted-foreground/80 mt-4 text-right">{review.date}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        {visibleReviews < reviews.length && (
          <div className="text-center mt-12">
            <Button onClick={loadMore} size="lg">
              Load More Reviews
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
