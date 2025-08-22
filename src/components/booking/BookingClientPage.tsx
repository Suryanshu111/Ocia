
"use client";

import { useState, useMemo, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar as CalendarIcon, Clock, Loader2, AlertCircle } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from '@/hooks/use-toast';
import { Calendar } from '@/components/ui/calendar';
import { add, format, set, getDay, parse, startOfDay, endOfDay } from 'date-fns';
import { addDoc, collection } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

interface AvailabilityData {
    availableDays: string[]; // e.g., ["monday", "tuesday"]
    startTime: string; // e.g., "09:00"
    endTime: string; // e.g., "17:00"
}

// Define the shape of the therapist object
interface Therapist {
  id: string;
  name: string;
  credentials: string;
  avatar: string;
  price: number;
  availabilityData: AvailabilityData | null;
}

interface BookingClientPageProps {
  therapist: Therapist;
}


export default function BookingClientPage({ therapist }: BookingClientPageProps) {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      toast({
        variant: "destructive",
        title: "Authentication Required",
        description: "You must be logged in to book a session.",
      });
      router.push('/login');
    }
  }, [user, authLoading, router, toast]);

  const dayMapping = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

  const timeSlots = useMemo(() => {
    if (!selectedDate || !therapist.availabilityData) return [];

    const { availableDays, startTime, endTime } = therapist.availabilityData;
    const selectedDayName = dayMapping[getDay(selectedDate)];
    
    if (!availableDays.includes(selectedDayName)) {
        return []; // Not available on this day
    }

    const slots = [];
    const startDateTime = parse(startTime, 'HH:mm', selectedDate);
    const endDateTime = parse(endTime, 'HH:mm', selectedDate);

    // Generate slots every 30 minutes from start to end
    let currentTime = startDateTime;
    while (currentTime < endDateTime) {
        slots.push(format(currentTime, "HH:mm"));
        currentTime = add(currentTime, { minutes: 30 });
    }
    
    // Filter slots that are in the past for the current day
    const now = new Date();
    if (format(selectedDate, 'yyyy-MM-dd') === format(now, 'yyyy-MM-dd')) {
        return slots.filter(slot => {
            const [hours, minutes] = slot.split(':').map(Number);
            const slotTime = set(selectedDate, { hours, minutes });
            return slotTime > now;
        });
    }

    return slots;
  }, [selectedDate, therapist.availabilityData]);


  const handleBookingRequest = async () => {
    setIsLoading(true);
    if (!user) {
        toast({
            variant: "destructive",
            title: "Not Logged In",
            description: "You must be logged in to book a session.",
        });
        router.push('/login');
        setIsLoading(false);
        return;
    }

    if (!selectedDate || !selectedTime) {
        toast({
            variant: "destructive",
            title: "Incomplete Selection",
            description: "Please select a date and time for your session.",
        });
        setIsLoading(false);
        return;
    }

    const [hours, minutes] = selectedTime.split(':').map(Number);
    const finalDateTime = set(selectedDate, { hours, minutes, seconds: 0, milliseconds: 0 });

    try {
        await addDoc(collection(db, "appointments"), {
            patientId: user.uid,
            patientName: user.displayName || user.email || "Anonymous",
            therapistId: therapist.id,
            therapistName: therapist.name,
            sessionTimestamp: finalDateTime.toISOString(),
            status: "Pending", // Set initial status to Pending
            createdAt: new Date().toISOString(),
            amount: therapist.price,
            videoRoomUrl: `https://meet.jit.si/Ocia-Session-${user.uid}-${therapist.id}-${Date.now()}` 
        });
        
        // Redirect to a confirmation page
        router.push("/session-confirmed");

    } catch (error) {
        console.error("Error creating appointment:", error);
        toast({
            variant: "destructive",
            title: "Booking Failed",
            description: "Could not save your appointment. Please try again.",
        });
    } finally {
        setIsLoading(false);
    }
  }

  const isDayAvailable = selectedDate && therapist.availabilityData?.availableDays.includes(dayMapping[getDay(selectedDate)]);

  if (authLoading || !user) {
    return (
        <div className="flex h-screen items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin" />
        </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary/30 flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-headline">Book a Session</CardTitle>
          <CardDescription>Select a date and time to schedule your session with {therapist.name}.</CardDescription>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 gap-8">
            <div className="flex flex-col items-center">
                <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={(date) => {
                        setSelectedDate(date);
                        setSelectedTime(undefined); // Reset time on new date selection
                    }}
                    disabled={(date) => {
                        if (date < startOfDay(new Date()) || date > endOfDay(add(new Date(), {days: 30}))) return true;
                        if (!therapist.availabilityData) return true; // Disable if no availability is set
                        const dayName = dayMapping[getDay(date)];
                        return !therapist.availabilityData.availableDays.includes(dayName);
                    }}
                    className="rounded-md border"
                />
            </div>
            <div className='space-y-4'>
                <h3 className="text-lg font-semibold text-center md:text-left">
                    Available Times for {selectedDate ? format(selectedDate, 'PPP') : '...'}
                </h3>
                {selectedDate && !therapist.availabilityData ? (
                    <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Not Available</AlertTitle>
                        <AlertDescription>This therapist has not set their availability yet.</AlertDescription>
                    </Alert>
                ) : selectedDate && isDayAvailable && timeSlots.length > 0 ? (
                    <div className="grid grid-cols-3 gap-2">
                        {timeSlots.map(time => (
                            <Button 
                                key={time} 
                                variant={selectedTime === time ? "default" : "outline"}
                                onClick={() => setSelectedTime(time)}
                                disabled={!selectedDate}
                            >
                                <Clock className="mr-2 h-4 w-4" />
                                {time}
                            </Button>
                        ))}
                    </div>
                ) : (
                    <Alert>
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>No Slots Available</AlertTitle>
                        <AlertDescription>
                            This therapist has no available slots for this day. Please select another date.
                        </AlertDescription>
                    </Alert>
                )}
            </div>
        </CardContent>
        <CardFooter className="flex-col sm:flex-row gap-2 pt-6">
            <Button
              variant="outline"
              size="lg"
              className="w-full"
              onClick={() => router.back()}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              className="w-full"
              size="lg"
              onClick={handleBookingRequest}
              disabled={!selectedDate || !selectedTime || isLoading}
            >
              {isLoading ? (
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              ) : (
                <Clock className="mr-2 h-5 w-5" />
              )}
              {isLoading ? 'Sending Request...' : 'Request Session'}
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
