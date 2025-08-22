import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Star } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Review {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  comment: string;
}

interface PatientReviewsProps {
  reviews: Review[];
}

export default function PatientReviews({ reviews }: PatientReviewsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Patient Reviews</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-72">
          <div className="space-y-6">
            {reviews.map(review => (
              <div key={review.id} className="flex gap-4">
                <Avatar>
                  <AvatarImage src={review.avatar} alt={review.name} />
                  <AvatarFallback>{review.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center justify-between">
                     <p className="font-semibold">{review.name}</p>
                     <div className="flex items-center gap-1 text-yellow-400">
                        {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                     </div>
                  </div>
                  <p className="text-muted-foreground text-sm mt-1">{review.comment}</p>
                </div>
              </div>
            ))}
             {reviews.length === 0 && (
                <p className="text-muted-foreground text-center">No reviews yet.</p>
             )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
