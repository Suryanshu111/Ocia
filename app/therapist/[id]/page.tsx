
import { notFound } from 'next/navigation';
import TherapistProfileClient from '@/components/therapist/TherapistProfileClient';
import { db } from '@/lib/firebase';
import { doc, getDoc } from 'firebase/firestore';

interface TherapistProfilePageProps {
  params: {
    id: string;
  };
}

async function getTherapistData(id: string) {
    const therapistRef = doc(db, 'therapists', id);
    const therapistSnap = await getDoc(therapistRef);

    if (!therapistSnap.exists()) {
        return null;
    }
    
    const data = therapistSnap.data();
    return {
        id: therapistSnap.id,
        name: data.fullName,
        credentials: data.credentials,
        avatar: data.avatar,
        specializations: data.specializations || [],
        rating: data.rating || 0,
        reviewCount: data.reviewCount || 0,
        price: data.price || 0,
        bio: data.bio,
        fullBio: data.fullBio,
        experience: data.experience,
        languages: data.languages || [],
        availability: data.availability,
        sessionFormats: data.sessionFormats || ['Live Video'],
        responseTime: data.responseTime || 'Replies within 48 hours'
    };
}


export default async function TherapistProfilePage({ params }: TherapistProfilePageProps) {
  const therapistId = params.id;
  const therapist = await getTherapistData(therapistId);
  
  // TODO: Fetch reviews for this therapist
  const reviews = [];

  if (!therapist) {
    notFound();
  }

  return (
    <TherapistProfileClient therapist={therapist} reviews={reviews} />
  );
}
