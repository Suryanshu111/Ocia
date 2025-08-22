
"use client";

import VideoSession from "@/components/session/VideoSession";
import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import { notFound, useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Loader2 } from "lucide-react";

interface Appointment {
    id: string;
    therapistName: string;
    patientName: string;
    sessionTimestamp: string;
    videoRoomUrl: string;
    patientId: string;
}

export default function SessionPage() {
    const params = useParams();
    const { user, loading: authLoading } = useAuth();
    const [appointment, setAppointment] = useState<Appointment | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const id = typeof params.id === 'string' ? params.id : '';

    useEffect(() => {
        if (authLoading) return;
        if (!user) {
            setError("You must be logged in to view this page.");
            setLoading(false);
            return;
        }
        if (!id) {
            notFound();
            return;
        }

        const getAppointment = async () => {
            const docRef = doc(db, "appointments", id);
            try {
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    const data = docSnap.data();
                    const appointmentData = { 
                        id: docSnap.id,
                        therapistName: data.therapistName || "Therapist",
                        patientName: data.patientName || "Patient",
                        sessionTimestamp: data.sessionTimestamp || new Date().toISOString(),
                        videoRoomUrl: data.videoRoomUrl || "",
                        patientId: data.patientId || "",
                    };
                    
                    // Client-side validation
                    if (user.uid !== data.patientId && user.uid !== data.therapistId) {
                         setError("You do not have permission to view this session.");
                    } else {
                        setAppointment(appointmentData);
                    }

                } else {
                    setError("Session not found.");
                }
            } catch (err: any) {
                console.error(err);
                setError(err.message || "An error occurred while fetching the session.");
            } finally {
                setLoading(false);
            }
        };

        getAppointment();
    }, [id, user, authLoading]);

    if (loading || authLoading) {
        return (
            <div className="flex h-screen items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        );
    }
    
    if (error) {
        return <div className="flex h-screen items-center justify-center text-red-500">{error}</div>;
    }

    if (!appointment) {
        notFound();
    }
    
    return <VideoSession appointment={appointment} />;
}
