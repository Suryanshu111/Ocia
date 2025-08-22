
"use client";

import { useState } from "react";
import { doc, updateDoc, DocumentData } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { format } from "date-fns";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";

interface Appointment extends DocumentData {
    id: string;
    patientName: string;
    patientId: string;
    sessionTimestamp: string;
    status: "Pending" | "Approved" | "Rejected";
}

interface AppointmentRequestsProps {
    requests: Appointment[];
}

export default function AppointmentRequests({ requests }: AppointmentRequestsProps) {
  const { user: therapistUser } = useAuth();
  const { toast } = useToast();
  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>({});

  const handleUpdateStatus = async (appointment: Appointment, status: "Approved" | "Rejected") => {
    setLoadingStates(prev => ({...prev, [appointment.id]: true}));
    try {
        const appointmentRef = doc(db, "appointments", appointment.id);
        await updateDoc(appointmentRef, { status });

        // If approved, create the relationship between therapist and patient
        if (status === 'Approved' && therapistUser) {
            const therapistRef = doc(db, "therapists", therapistUser.uid);
            
            // Using dot notation to update a field in a map
            await updateDoc(therapistRef, {
                [`patientIds.${appointment.patientId}`]: true
            });
        }

        toast({
            title: `Appointment ${status}`,
            description: "The patient will be notified of the change.",
        });
    } catch (error) {
        console.error("Error updating appointment: ", error);
        toast({
            variant: "destructive",
            title: "Update Failed",
            description: "Could not update the appointment status. Please try again.",
        })
    } finally {
        setLoadingStates(prev => ({...prev, [appointment.id]: false}));
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Appointment Requests</CardTitle>
        <CardDescription>Review and respond to new session requests from patients.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Patient</TableHead>
              <TableHead>Requested Date</TableHead>
              <TableHead>Requested Time</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {requests.map((appointment) => (
              <TableRow key={appointment.id}>
                <TableCell className="font-medium">{appointment.patientName}</TableCell>
                <TableCell>{format(new Date(appointment.sessionTimestamp), "MMM d, yyyy")}</TableCell>
                <TableCell>{format(new Date(appointment.sessionTimestamp), "h:mm a")}</TableCell>
                <TableCell className="text-right space-x-2">
                    <Button variant="outline" size="sm" onClick={() => handleUpdateStatus(appointment, 'Approved')} disabled={loadingStates[appointment.id]}>
                        {loadingStates[appointment.id] ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                        Approve
                    </Button>
                    <Button variant="destructive" size="sm" onClick={() => handleUpdateStatus(appointment, 'Rejected')} disabled={loadingStates[appointment.id]}>
                        {loadingStates[appointment.id] ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                        Reject
                    </Button>
                </TableCell>
              </TableRow>
            ))}
            {requests.length === 0 && (
                <TableRow>
                    <TableCell colSpan={4} className="text-center text-muted-foreground h-24">
                        You have no pending appointment requests.
                    </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
