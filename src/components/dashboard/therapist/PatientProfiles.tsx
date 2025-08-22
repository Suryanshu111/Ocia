
"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Loader2, User } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { collection, query, where, getDocs, doc, getDoc, DocumentData, Timestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

interface Patient {
    id: string;
    name: string;
    email: string;
    lastSession: string;
    avatar: string;
}

export default function PatientProfiles() {
    const { user, loading: authLoading } = useAuth();
    const { toast } = useToast();
    const [patients, setPatients] = useState<Patient[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (authLoading || !user) return;

        const fetchPatients = async () => {
            setLoading(true);
            try {
                // Step 1: Find all approved appointments for the current therapist
                const appointmentsQuery = query(
                    collection(db, "appointments"),
                    where("therapistId", "==", user.uid),
                    where("status", "==", "Approved")
                );
                const appointmentsSnapshot = await getDocs(appointmentsQuery);

                // Step 2: Create a map of unique patient IDs to their last session date
                const patientSessionMap = new Map<string, string>();
                appointmentsSnapshot.forEach((appointmentDoc) => {
                    const appointment = appointmentDoc.data();
                    const patientId = appointment.patientId;
                    const sessionTimestamp = new Date(appointment.sessionTimestamp);
                    
                    const existingTimestamp = patientSessionMap.get(patientId);
                    if (!existingTimestamp || sessionTimestamp > new Date(existingTimestamp)) {
                        patientSessionMap.set(patientId, appointment.sessionTimestamp);
                    }
                });

                // Step 3: Fetch details for each unique patient
                const patientPromises = Array.from(patientSessionMap.keys()).map(async (patientId) => {
                    const patientDocRef = doc(db, "patients", patientId);
                    const patientDocSnap = await getDoc(patientDocRef);

                    if (patientDocSnap.exists()) {
                        const patientData = patientDocSnap.data();
                        return {
                            id: patientId,
                            name: patientData.fullName || "N/A",
                            email: patientData.email || "N/A",
                            lastSession: format(new Date(patientSessionMap.get(patientId)!), "MMM d, yyyy"),
                            avatar: patientData.photoURL || `https://placehold.co/40x40.png?text=${(patientData.fullName || 'P').charAt(0)}`,
                        };
                    }
                    return null;
                });
                
                const fetchedPatients = (await Promise.all(patientPromises)).filter(p => p !== null) as Patient[];
                
                // Sort by last session date, most recent first
                fetchedPatients.sort((a,b) => new Date(b.lastSession).getTime() - new Date(a.lastSession).getTime());

                setPatients(fetchedPatients);

            } catch (error) {
                console.error("Error fetching patients:", error);
                toast({
                    variant: "destructive",
                    title: "Error",
                    description: "Could not fetch patient list."
                });
            } finally {
                setLoading(false);
            }
        };

        fetchPatients();
    }, [user, authLoading, toast]);


    if (loading) {
        return (
            <div className="flex h-64 items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        )
    }

  return (
    <Card>
      <CardHeader>
        <CardTitle>My Patients</CardTitle>
        <CardDescription>A list of your current and past patients.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead className="hidden sm:table-cell">Email</TableHead>
              <TableHead className="text-right">Last Session</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {patients.map((patient) => (
              <TableRow key={patient.id}>
                <TableCell className="flex items-center gap-3">
                    <Avatar>
                        <AvatarImage src={patient.avatar} alt={patient.name} />
                        <AvatarFallback>{patient.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{patient.name}</span>
                </TableCell>
                <TableCell className="hidden sm:table-cell">{patient.email}</TableCell>
                <TableCell className="text-right">{patient.lastSession}</TableCell>
              </TableRow>
            ))}
             {patients.length === 0 && (
                <TableRow>
                    <TableCell colSpan={3} className="text-center h-24 text-muted-foreground">No Patients Found</TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
