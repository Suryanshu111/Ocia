
"use client";

import { useEffect, useState } from "react";
import { collection, query, where, onSnapshot, DocumentData, FirebaseError, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import Link from "next/link";
import { Video, Loader2, Calendar, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";

interface Appointment extends DocumentData {
    id: string;
    therapistName: string;
    sessionTimestamp: string;
    status: "Pending" | "Approved" | "Rejected";
    videoRoomUrl: string;
}

export default function BookedSessions() {
  const { user, loading } = useAuth();
  const { toast } = useToast();
  const [sessions, setSessions] = useState<Appointment[]>([]);
  const [dataLoading, setDataLoading] = useState(true);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    // Update the current time to re-evaluate if the join button should be enabled
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000 * 60); // Update every minute
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (loading || !user) {
        if (!loading) setDataLoading(false);
        return;
    };

    setDataLoading(true);
    const q = query(collection(db, "appointments"), where("patientId", "==", user.uid));
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const fetchedSessions: Appointment[] = [];
      querySnapshot.forEach((doc) => {
        fetchedSessions.push({ id: doc.id, ...doc.data() } as Appointment);
      });
       // Sort on the client side by date, newest first
      fetchedSessions.sort((a, b) => new Date(b.sessionTimestamp).getTime() - new Date(a.sessionTimestamp).getTime());
      setSessions(fetchedSessions);
      setDataLoading(false);
    }, (error: FirebaseError) => {
      console.error("Error fetching patient sessions: ", error);
       toast({
            variant: "destructive",
            title: "Permissions Error",
            description: "Could not fetch your appointments."
        })
      setDataLoading(false);
    });

    return () => unsubscribe();
  }, [user, loading, toast]);

  const getBadgeVariant = (status: "Pending" | "Approved" | "Rejected") => {
    switch (status) {
      case "Approved":
        return "default";
      case "Rejected":
        return "destructive";
      default:
        return "secondary";
    }
  }

  const isJoinable = (sessionTimestamp: string) => {
    const sessionTime = new Date(sessionTimestamp);
    const tenMinutes = 10 * 60 * 1000;
    const sessionDuration = 30 * 60 * 1000; // Assuming a 30-minute session
    const startTime = sessionTime.getTime() - tenMinutes;
    const endTime = sessionTime.getTime() + sessionDuration;
    return now.getTime() >= startTime && now.getTime() <= endTime;
  };


  if (dataLoading || loading) {
    return <div className="flex justify-center items-center p-8"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }
  
  if (sessions.length === 0) {
    return (
        <div className="text-center text-muted-foreground py-12">
            You have no upcoming or past sessions.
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
                  <TableHead>Therapist</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sessions.map((session) => (
                  <TableRow key={session.id}>
                    <TableCell>{session.therapistName}</TableCell>
                    <TableCell>{format(new Date(session.sessionTimestamp), "MMM d, yyyy")}</TableCell>
                    <TableCell>{format(new Date(session.sessionTimestamp), "h:mm a")}</TableCell>
                    <TableCell>
                      <Badge
                        variant={getBadgeVariant(session.status)}
                      >
                        {session.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {session.status === 'Approved' ? (
                         <Button asChild size="sm" disabled={!isJoinable(session.sessionTimestamp)}>
                            <Link href={`/session/${session.id}`}>
                                <Video className="mr-2 h-4 w-4" />
                                Join
                            </Link>
                        </Button>
                      ) : (
                        <span className="text-muted-foreground text-xs">N/A</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
        </div>
        {/* Mobile View */}
        <div className="md:hidden space-y-4">
            {sessions.map(session => (
                <Card key={session.id} className="p-4">
                    <div className="flex justify-between items-start">
                        <p className="font-bold">{session.therapistName}</p>
                         <Badge variant={getBadgeVariant(session.status)}>
                            {session.status}
                        </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground mt-2 space-y-1">
                        <p className="flex items-center gap-2"><Calendar className="h-4 w-4" /> {format(new Date(session.sessionTimestamp), "MMMM d, yyyy")}</p>
                        <p className="flex items-center gap-2"><Clock className="h-4 w-4" /> {format(new Date(session.sessionTimestamp), "h:mm a")}</p>
                    </div>
                     <div className="mt-4">
                      {session.status === 'Approved' ? (
                         <Button asChild size="sm" className="w-full" disabled={!isJoinable(session.sessionTimestamp)}>
                            <Link href={`/session/${session.id}`}>
                                <Video className="mr-2 h-4 w-4" />
                                Join
                            </Link>
                        </Button>
                      ) : (
                        <Button size="sm" className="w-full" disabled>No Action Available</Button>
                      )}
                    </div>
                </Card>
            ))}
        </div>
    </>
  );
}
