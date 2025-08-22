"use client";

import { useEffect, useState } from "react";
import { collection, query, where, onSnapshot, doc, updateDoc, DocumentData } from "firebase/firestore";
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
import Link from "next/link";

interface PendingTherapist extends DocumentData {
    id: string; // Firestore document ID
    fullName: string;
    email: string;
    createdAt: string;
}

export default function PendingApprovals() {
  const { toast } = useToast();
  const [therapists, setTherapists] = useState<PendingTherapist[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const q = query(collection(db, "therapists"), where("status", "==", "pending"));
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const fetchedTherapists: PendingTherapist[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        fetchedTherapists.push({
            id: doc.id,
            fullName: data.fullName,
            email: data.email,
            createdAt: new Date(data.createdAt).toLocaleDateString(),
        });
      });
      setTherapists(fetchedTherapists);
      setLoading(false);
    }, (error) => {
        console.error("Error fetching pending therapists: ", error);
        toast({
            variant: "destructive",
            title: "Fetch Error",
            description: "Could not fetch pending applications."
        });
        setLoading(false);
    });

    return () => unsubscribe();
  }, [toast]);

  const handleUpdateStatus = async (id: string, status: "approved" | "rejected") => {
    setLoadingStates(prev => ({...prev, [id]: true}));
    try {
        const therapistRef = doc(db, "therapists", id);
        await updateDoc(therapistRef, { status });
        toast({
            title: `Therapist ${status}`,
            description: "The therapist's status has been updated.",
        });
        // TODO: Send email notification on approval
    } catch (error) {
        console.error("Error updating status: ", error);
        toast({
            variant: "destructive",
            title: "Update Failed",
            description: "Could not update the therapist's status.",
        })
    } finally {
        setLoadingStates(prev => ({...prev, [id]: false}));
    }
  }

  if (loading) {
    return <div className="flex justify-center items-center p-8"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Submitted</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {therapists.map((therapist) => (
          <TableRow key={therapist.id}>
            <TableCell>
                <Link href={`/therapist/${therapist.id}`} className="font-medium text-primary hover:underline">
                    {therapist.fullName}
                </Link>
            </TableCell>
            <TableCell>{therapist.email}</TableCell>
            <TableCell>{therapist.createdAt}</TableCell>
            <TableCell className="text-right space-x-2">
                <Button variant="outline" size="sm" onClick={() => handleUpdateStatus(therapist.id, 'approved')} disabled={loadingStates[therapist.id]}>
                    {loadingStates[therapist.id] && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Approve
                </Button>
                <Button variant="destructive" size="sm" onClick={() => handleUpdateStatus(therapist.id, 'rejected')} disabled={loadingStates[therapist.id]}>
                    {loadingStates[therapist.id] && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Reject
                </Button>
            </TableCell>
          </TableRow>
        ))}
         {therapists.length === 0 && (
            <TableRow>
                <TableCell colSpan={4} className="text-center text-muted-foreground">
                    No pending applications.
                </TableCell>
            </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
