
"use client";

import { useEffect, useState } from "react";
import { DocumentData } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Loader2, Video } from "lucide-react";
import { format } from "date-fns";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface Appointment extends DocumentData {
    id: string;
    patientName: string;
    sessionTimestamp: string;
    videoRoomUrl: string;
}

interface MySessionsProps {
    sessions: Appointment[];
}

export default function MySessions({ sessions }: MySessionsProps) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000 * 60); // Update every minute
    return () => clearInterval(timer);
  }, []);

  const isJoinable = (sessionTimestamp: string) => {
    const sessionTime = new Date(sessionTimestamp).getTime();
    const tenMinutes = 10 * 60 * 1000;
    const thirtyMinutes = 30 * 60 * 1000;
    const currentTime = now.getTime();

    const startTime = sessionTime - tenMinutes;
    const endTime = sessionTime + thirtyMinutes;

    return currentTime >= startTime && currentTime <= endTime;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>My Approved Sessions</CardTitle>
        <CardDescription>Here are your upcoming confirmed sessions.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Patient</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Time</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sessions.map((session) => (
              <TableRow key={session.id}>
                <TableCell className="font-medium">{session.patientName}</TableCell>
                <TableCell>{format(new Date(session.sessionTimestamp), "MMM d, yyyy")}</TableCell>
                <TableCell>{format(new Date(session.sessionTimestamp), "h:mm a")}</TableCell>
                <TableCell className="text-right">
                  <Button asChild size="sm" disabled={!isJoinable(session.sessionTimestamp)}>
                    <Link href={`/session/${session.id}`}>
                        <Video className="mr-2 h-4 w-4" />
                        Join Now
                    </Link>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {sessions.length === 0 && (
                <TableRow>
                    <TableCell colSpan={4} className="text-center text-muted-foreground h-24">
                        You have no upcoming sessions.
                    </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
