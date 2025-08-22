
"use client";

import { useEffect, useState } from "react";
import { collection, query, onSnapshot, DocumentData, doc, deleteDoc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Trash2, ShieldOff, ShieldCheck } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Patient extends DocumentData {
    id: string; // Firestore document ID
    fullName: string;
    email: string;
    createdAt: string;
    photoURL?: string;
    status?: 'active' | 'suspended';
}

export default function AllPatients() {
  const { toast } = useToast();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const q = query(collection(db, "patients"));
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const fetchedPatients: Patient[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        fetchedPatients.push({
            id: doc.id,
            fullName: data.fullName,
            email: data.email,
            createdAt: data.createdAt ? new Date(data.createdAt).toLocaleDateString() : 'N/A',
            photoURL: data.photoURL,
            status: data.status || 'active',
        });
      });
      setPatients(fetchedPatients);
      setLoading(false);
    }, (error) => {
        console.error("Error fetching patients: ", error);
        toast({
            variant: "destructive",
            title: "Fetch Error",
            description: "Could not fetch the list of patients."
        });
        setLoading(false);
    });

    return () => unsubscribe();
  }, [toast]);

  const handleUpdateStatus = async (patientId: string, newStatus: 'active' | 'suspended') => {
    setLoadingStates(prev => ({...prev, [patientId]: true}));
    try {
        const patientRef = doc(db, "patients", patientId);
        await updateDoc(patientRef, { status: newStatus });
        toast({
            title: `Patient ${newStatus === 'active' ? 'Re-instated' : 'Suspended'}`,
            description: "The patient's status has been updated.",
        });
    } catch (error) {
        console.error("Error updating patient status: ", error);
        toast({
            variant: "destructive",
            title: "Update Failed",
            description: "Could not update the patient's status.",
        })
    } finally {
        setLoadingStates(prev => ({...prev, [patientId]: false}));
    }
  };

  const handleDelete = async (patientId: string) => {
    if (!window.confirm("Are you sure you want to delete this patient? This action cannot be undone.")) {
      return;
    }
    setLoadingStates(prev => ({...prev, [patientId]: true}));
    try {
      await deleteDoc(doc(db, "patients", patientId));
      toast({
        title: "Patient Deleted",
        description: "The patient's profile has been removed.",
      });
    } catch (error) {
      console.error("Error deleting patient:", error);
      toast({
        variant: "destructive",
        title: "Deletion Failed",
        description: "Could not delete the patient profile.",
      });
    } finally {
        setLoadingStates(prev => ({...prev, [patientId]: false}));
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center p-8"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Joined</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {patients.map((patient) => (
          <TableRow key={patient.id}>
            <TableCell>
                <div className="flex items-center gap-2">
                    <Avatar>
                        <AvatarImage src={patient.photoURL} />
                        <AvatarFallback>{patient.fullName?.charAt(0) || 'P'}</AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{patient.fullName}</span>
                    {patient.status === 'suspended' && <Badge variant="destructive">Suspended</Badge>}
                </div>
            </TableCell>
            <TableCell>{patient.email}</TableCell>
            <TableCell>{patient.createdAt}</TableCell>
            <TableCell className="text-right">
              {patient.status === 'suspended' ? (
                 <Button variant="ghost" size="icon" onClick={() => handleUpdateStatus(patient.id, 'active')} disabled={loadingStates[patient.id]}>
                    <ShieldCheck className="h-4 w-4 text-green-500" />
                    <span className="sr-only">Re-instate</span>
                </Button>
              ) : (
                <Button variant="ghost" size="icon" onClick={() => handleUpdateStatus(patient.id, 'suspended')} disabled={loadingStates[patient.id]}>
                    <ShieldOff className="h-4 w-4 text-orange-500" />
                    <span className="sr-only">Suspend</span>
                </Button>
              )}
              <Button variant="ghost" size="icon" onClick={() => handleDelete(patient.id)} disabled={loadingStates[patient.id]}>
                <Trash2 className="h-4 w-4 text-destructive" />
                <span className="sr-only">Delete</span>
              </Button>
            </TableCell>
          </TableRow>
        ))}
         {patients.length === 0 && (
            <TableRow>
                <TableCell colSpan={4} className="text-center text-muted-foreground h-24">
                    No patients found.
                </TableCell>
            </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
