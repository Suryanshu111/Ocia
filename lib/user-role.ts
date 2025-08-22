
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

export type UserRole = "admin" | "therapist" | "patient";

export async function getUserRole(userId: string): Promise<{role: UserRole | null, data: any}> {
    if (!userId) return { role: null, data: null };
    
    // Check for admin role in the 'users' collection first.
    const userDocRef = doc(db, "users", userId);
    const userDocSnap = await getDoc(userDocRef);
    if (userDocSnap.exists()) {
        return { role: 'admin', data: userDocSnap.data() };
    }

    // Check for therapist role.
    const therapistDocRef = doc(db, "therapists", userId);
    const therapistDocSnap = await getDoc(therapistDocRef);
    if (therapistDocSnap.exists()) {
        const therapistData = therapistDocSnap.data();
        // Only grant the 'therapist' role if their status is 'approved'.
        if (therapistData.status === 'approved') {
            return { role: 'therapist', data: therapistData };
        } else {
             // For pending or rejected therapists, return null role to prevent login.
             // Pass the data along so the login page can show a specific message.
             return { role: null, data: therapistData };
        }
    }

    // Check for patient role.
    const patientDocRef = doc(db, "patients", userId);
    const patientDocSnap = await getDoc(patientDocRef);
    if (patientDocSnap.exists()) {
        return { role: 'patient', data: patientDocSnap.data() };
    };
    
    // If no role is found in any collection, return null.
    return { role: null, data: null };
}
