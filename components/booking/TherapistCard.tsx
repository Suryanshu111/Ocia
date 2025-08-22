
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star } from 'lucide-react';
import Link from 'next/link';

interface Therapist {
  id: string;
  name: string;
  avatar: string;
  specializations: string[];
  rating: number;
  price: number;
  bio: string;
}

interface TherapistCardProps {
  therapist: Therapist;
  showBookButton?: boolean;
}

export default function TherapistCard({ therapist, showBookButton = true }: TherapistCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 shadow-lg w-[200px] h-[300px] bg-card">
      <CardHeader className="p-4 items-center text-center">
        <div className="relative">
          <Image
            src={therapist.avatar}
            alt={`Portrait of ${therapist.name}`}
            width={96}
            height={96}
            className="w-24 h-24 rounded-full object-cover border-4 border-primary/20"
          />
          <div className="absolute bottom-0 right-0 flex items-center gap-1 bg-background/80 backdrop-blur-sm text-foreground px-2 py-1 rounded-full text-xs font-bold">
            <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
            <span>{therapist.rating.toFixed(1)}</span>
          </div>
        </div>
        <div className='mt-2'>
            <CardTitle className="text-base font-headline line-clamp-2">{therapist.name}</CardTitle>
             <div className="text-sm font-bold text-foreground my-1">
                ${therapist.price}<span className="text-xs font-normal text-muted-foreground">/session</span>
            </div>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-0 text-center flex-grow">
        <CardDescription className="text-xs line-clamp-3">
          {therapist.bio}
        </CardDescription>
      </CardContent>
      <CardFooter className="flex gap-2 p-4 pt-0">
        <Button asChild variant="outline" size="sm" className="w-full">
            <Link href={`/therapist/${therapist.id}`}>Profile</Link>
        </Button>
        {showBookButton && (
            <Button asChild size="sm" className="w-full">
                <Link href={`/book/${therapist.id}`}>Book</Link>
            </Button>
        )}
      </CardFooter>
    </Card>
  );
}
