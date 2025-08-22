
"use client";

import { useEffect, useState } from "react";
import { collection, query, where, onSnapshot, DocumentData, deleteDoc, doc, updateDoc } from "firebase/firestore";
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
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";


interface ApprovedTherapist extends DocumentData {
    id: string; // Firestore document ID
    fullName: string;
    email: string;
    specializations: string[];
    status: 'approved' | 'suspended';
}

export default function ApprovedTherapists() {
  const { toast } = useToast();
  const [therapists, setTherapists] = useState<ApprovedTherapist[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const q = query(collection(db, "therapists"), where("status", "in", ["approved", "suspended"]));
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const fetchedTherapists: ApprovedTherapist[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        fetchedTherapists.push({
            id: doc.id,
            fullName: data.fullName,
            email: data.email,
            specializations: data.specializations || [],
            status: data.status,
        });
      });
      setTherapists(fetchedTherapists);
      setLoading(false);
    }, (error) => {
        console.error("Error fetching approved therapists: ", error);
        toast({
            variant: "destructive",
            title: "Fetch Error",
            description: "Could not fetch approved therapists."
        });
        setLoading(false);
    });

    return () => unsubscribe();
  }, [toast]);
  
  const handleUpdateStatus = async (id: string, newStatus: 'approved' | 'suspended') => {
    setLoadingStates(prev => ({...prev, [id]: true}));
    try {
        const therapistRef = doc(db, "therapists", id);
        await updateDoc(therapistRef, { status: newStatus });
        toast({
            title: `Therapist ${newStatus}`,
            description: "The therapist's status has been updated.",
        });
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

  const handleDelete = async (therapistId: string) => {
    if (!window.confirm("Are you sure you want to delete this therapist? This will remove their profile and access.")) {
      return;
    }
    setLoadingStates(prev => ({...prev, [therapistId]: true}));
    try {
      await deleteDoc(doc(db, "therapists", therapistId));
      toast({
        title: "Therapist Deleted",
        description: "The therapist's profile has been removed.",
      });
    } catch (error) {
      console.error("Error deleting therapist:", error);
      toast({
        variant: "destructive",
        title: "Deletion Failed",
        description: "Could not delete the therapist profile.",
      });
    } finally {
        setLoadingStates(prev => ({...prev, [therapistId]: false}));
    }
  };


  if (loading) {
    return <div className="flex justify-center items-center p-8"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }
  
  if (therapists.length === 0) {
    return (
        <div className="text-center text-muted-foreground h-24 flex items-center justify-center">
            No approved therapists yet.
        </div>
    )
  }

  return (
    <>
    {/* Desktop View */}
    <div className="hidden md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Specializations</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {therapists.map((therapist) => (
              <TableRow key={therapist.id}>
                <TableCell>
                    <div className="flex items-center gap-2">
                        <Link href={`/therapist/${therapist.id}`} className="font-medium text-primary hover:underline">
                            {therapist.fullName}
                        </Link>
                        {therapist.status === 'suspended' && <Badge variant="destructive">Suspended</Badge>}
                    </div>
                </TableCell>
                <TableCell>{therapist.email}</TableCell>
                <TableCell>
                    <div className="flex flex-wrap gap-1">
                        {therapist.specializations.map(spec => <Badge key={spec} variant="secondary">{spec}</Badge>)}
                    </div>
                </TableCell>
                 <TableCell className="text-right">
                  {therapist.status === 'approved' ? (
                    <Button variant="ghost" size="icon" onClick={() => handleUpdateStatus(therapist.id, 'suspended')} disabled={loadingStates[therapist.id]}>
                        <ShieldOff className="h-4 w-4 text-orange-500" />
                        <span className="sr-only">Suspend</span>
                    </Button>
                  ) : (
                    <Button variant="ghost" size="icon" onClick={() => handleUpdateStatus(therapist.id, 'approved')} disabled={loadingStates[therapist.id]}>
                        <ShieldCheck className="h-4 w-4 text-green-500" />
                        <span className="sr-only">Re-instate</span>
                    </Button>
                  )}
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(therapist.id)} disabled={loadingStates[therapist.id]}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                    <span className="sr-only">Delete</span>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
    </div>
    {/* Mobile View */}
    <div className="md:hidden space-y-4">
        {therapists.map(therapist => (
            <Card key={therapist.id} className="p-4">
                <div className="flex justify-between items-start">
                     <Link href={`/therapist/${therapist.id}`} className="font-bold hover:underline">
                        {therapist.fullName}
                    </Link>
                    {therapist.status === 'suspended' && <Badge variant="destructive">Suspended</Badge>}
                </div>
                <p className="text-sm text-muted-foreground mt-1">{therapist.email}</p>
                <div className="flex flex-wrap gap-1 mt-2">
                    {therapist.specializations.map(spec => <Badge key={spec} variant="secondary">{spec}</Badge>)}
                </div>
                <div className="mt-4 flex gap-2">
                     {therapist.status === 'approved' ? (
                        <Button variant="outline" size="sm" className="flex-1" onClick={() => handleUpdateStatus(therapist.id, 'suspended')} disabled={loadingStates[therapist.id]}>
                            <ShieldOff className="mr-2 h-4 w-4" /> Suspend
                        </Button>
                      ) : (
                        <Button variant="outline" size="sm" className="flex-1" onClick={() => handleUpdateStatus(therapist.id, 'approved')} disabled={loadingStates[therapist.id]}>
                            <ShieldCheck className="mr-2 h-4 w-4 text-green-500" /> Re-instate
                        </Button>
                      )}
                    <Button variant="destructive" size="sm" className="flex-1" onClick={() => handleDelete(therapist.id)} disabled={loadingStates[therapist.id]}>
                        <Trash2 className="mr-2 h-4 w-4" /> Delete
                    </Button>
                </div>
            </Card>
        ))}
    </div>
    </>
  );
}
