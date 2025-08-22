
"use client";

import { useState, useEffect } from 'react';
import TherapistCard from './TherapistCard';
import { Skeleton } from '@/components/ui/skeleton';
import { collection, query, where, onSnapshot, limit as firestoreLimit } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';

interface Therapist {
  id: string; // The document ID from Firestore (user UID)
  name: string;
  avatar: string;
  specializations: string[];
  rating: number;
  price: number;
  bio: string;
}

interface TherapistListProps {
    specialtyFilter?: string;
    nameFilter?: string;
    limit?: number;
}

export default function TherapistList({ specialtyFilter, nameFilter, limit }: TherapistListProps) {
    const [therapists, setTherapists] = useState<Therapist[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        setLoading(true);
        let constraints = [where("status", "==", "approved")];

        if (specialtyFilter) {
            constraints.push(where("specializations", "array-contains", specialtyFilter));
        }

        if (limit) {
            constraints.push(firestoreLimit(limit));
        }

        const q = query(collection(db, "therapists"), ...constraints);

        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            let fetchedTherapists: Therapist[] = [];
            querySnapshot.forEach((doc) => {
                const data = doc.data();
                fetchedTherapists.push({
                    id: doc.id,
                    name: data.fullName || "Therapist",
                    avatar: data.avatar || 'https://placehold.co/400x300.png',
                    specializations: data.specializations || ['General Speech Therapy'],
                    rating: data.rating || 4.5,
                    price: data.price || 85,
                    bio: data.bio || "A dedicated speech therapist ready to help."
                });
            });

            if (nameFilter && nameFilter.trim() !== '') {
                fetchedTherapists = fetchedTherapists.filter(therapist =>
                    therapist.name.toLowerCase().includes(nameFilter.toLowerCase())
                );
            }

            setTherapists(fetchedTherapists);
            setLoading(false);
        }, (error) => {
            console.error("Error fetching therapists:", error);
            toast({
                variant: "destructive",
                title: "Failed to load therapists",
                description: "There was a problem fetching the list of therapists. Please try again later."
            });
            setLoading(false);
        });

        return () => unsubscribe();
    }, [specialtyFilter, nameFilter, toast, limit]);

    if (loading) {
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8 mt-8 justify-items-center">
                {[...Array(limit || 4)].map((_, i) => (
                    <div key={i} className="flex flex-col space-y-3 items-center">
                        <Skeleton className="h-[300px] w-[200px] rounded-xl" />
                    </div>
                ))}
            </div>
        );
    }

    if (therapists.length === 0) {
        return (
            <div className="text-center py-12 text-muted-foreground">
                <p>No therapists found matching your criteria.</p>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8 mt-8 justify-items-center">
            {therapists.map(therapist => (
                <TherapistCard key={therapist.id} therapist={therapist} />
            ))}
        </div>
    );
}
