
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Star } from 'lucide-react';

interface Therapist {
  name: string;
  avatar: string;
  credentials?: string;
  rating: number;
  reviewCount?: number;
  specializations: string[];
}

interface ProfileHeaderProps {
  therapist: Therapist;
}

export default function ProfileHeader({ therapist }: ProfileHeaderProps) {
  return (
    <div className="bg-card shadow-sm rounded-lg p-6 md:p-8">
      <div className="flex flex-col md:flex-row items-center gap-6">
        <Image
          src={therapist.avatar || 'https://placehold.co/150x150.png'}
          alt={`Portrait of ${therapist.name}`}
          width={150}
          height={150}
          className="rounded-full border-4 border-primary/20 shadow-lg"
        />
        <div className="text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-bold font-headline">{therapist.name}</h1>
          {therapist.credentials && <p className="text-muted-foreground text-lg">{therapist.credentials}</p>}
          <div className="flex items-center gap-2 mt-2 justify-center md:justify-start">
            <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
            <span className="font-bold">{therapist.rating.toFixed(1)}</span>
            {therapist.reviewCount && <span className="text-muted-foreground">({therapist.reviewCount} reviews)</span>}
          </div>
          <div className="flex flex-wrap gap-2 mt-4 justify-center md:justify-start">
            {(therapist.specializations || []).map(spec => (
              <Badge key={spec} variant="secondary">{spec}</Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
