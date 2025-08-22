
import { notFound } from 'next/navigation';
import BookingClientPage from '@/components/booking/BookingClientPage';
import { db } from '@/lib/firebase';
import { doc, getDoc } from 'firebase/firestore';

interface BookingPageProps {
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
        name: data.fullName || "Therapist",
        credentials: data.credentials || "",
        avatar: data.avatar || "https://placehold.co/150x150.png",
        price: data.price || 85,
        availabilityData: data.availabilityData || null,
    };
}


// This is now a Server Component
export default async function BookingPage({ params }: BookingPageProps) {
  const therapistId = params.id;
  const therapist = await getTherapistData(therapistId);

  // Handle case where therapist is not found on the server
  if (!therapist) {
    notFound();
  }

  // Pass the fetched therapist data to the Client Component
  return <BookingClientPage therapist={therapist} />;
}
