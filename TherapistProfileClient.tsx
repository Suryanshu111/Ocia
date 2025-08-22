
"use client";

import ProfileHeader from '@/components/therapist/ProfileHeader';
import AboutSection from '@/components/therapist/AboutSection';
import SessionDetails from '@/components/therapist/SessionDetails';
import PatientReviews from '@/components/therapist/PatientReviews';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, Book } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { useRole } from '@/hooks/use-role';

// This is a new type definition based on the mock data shape.
// It's good practice to have types for props.
interface Therapist {
    id: string;
    name: string;
    credentials: string;
    avatar: string;
    specializations: string[];
    rating: number;
    reviewCount: number;
    price: number;
    bio: string;
    fullBio: string;
    experience: number;
    languages: string[];
    availability: string;
    sessionFormats: string[];
    responseTime: string;
}

interface Review {
    id: string;
    name: string;
    avatar: string;
    rating: number;
    comment: string;
}
interface TherapistProfileClientProps {
  therapist: Therapist;
  reviews: Review[];
}

export default function TherapistProfileClient({ therapist, reviews }: TherapistProfileClientProps) {
  const { role } = useRole();

  return (
    <div className="container mx-auto p-4 md:p-8">
        <div className="mb-6">
            <Button variant="ghost" asChild>
                <Link href="/book-session">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    All Therapists
                </Link>
            </Button>
        </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-3">
          <ProfileHeader therapist={therapist} />
        </div>
        <div className="lg:col-span-2 space-y-8">
          <AboutSection 
            bio={therapist.fullBio}
            experience={therapist.experience}
            languages={therapist.languages}
            availability={therapist.availability}
          />
          <PatientReviews reviews={reviews} />
        </div>
        <div className="space-y-8">
          <SessionDetails 
            price={therapist.price}
            duration={30}
            format={therapist.sessionFormats}
            responseTime={therapist.responseTime}
          />
          {role !== 'admin' && (
            <Card className="p-6 text-center">
              <h3 className="text-xl font-bold font-headline mb-4">Ready to start?</h3>
              <Button size="lg" className="w-full" asChild>
                <Link href={`/book/${therapist.id}`}>
                    <Book className="mr-2 h-5 w-5" />
                    Book This Therapist
                </Link>
              </Button>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
