
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";

const daysOfWeek = [
    { id: "monday", label: "Monday" },
    { id: "tuesday", label: "Tuesday" },
    { id: "wednesday", label: "Wednesday" },
    { id: "thursday", label: "Thursday" },
    { id: "friday", label: "Friday" },
    { id: "saturday", label: "Saturday" },
    { id: "sunday", label: "Sunday" },
] as const;


const availabilitySchema = z.object({
    availableDays: z.array(z.string()).refine((value) => value.some((item) => item), {
        message: "You have to select at least one day.",
    }),
    startTime: z.string().min(1, "Start time is required."),
    endTime: z.string().min(1, "End time is required."),
});


export default function AvailabilitySettings() {
    const { user } = useAuth();
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(true);

    const form = useForm<z.infer<typeof availabilitySchema>>({
        resolver: zodResolver(availabilitySchema),
        defaultValues: {
            availableDays: ["monday", "tuesday", "wednesday", "thursday", "friday"],
            startTime: "09:00",
            endTime: "17:00",
        }
    });

     useEffect(() => {
        if (user) {
            const fetchAvailabilityData = async () => {
                setIsFetching(true);
                const docRef = doc(db, "therapists", user.uid);
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    const data = docSnap.data();
                    if (data.availabilityData) {
                         form.reset({
                            availableDays: data.availabilityData.availableDays || [],
                            startTime: data.availabilityData.startTime || "09:00",
                            endTime: data.availabilityData.endTime || "17:00",
                        });
                    }
                }
                setIsFetching(false);
            };
            fetchAvailabilityData();
        }
    }, [user, form]);

    const onSubmit = async (values: z.infer<typeof availabilitySchema>) => {
        if (!user) return;
        setIsLoading(true);
        try {
            const therapistRef = doc(db, "therapists", user.uid);
            await updateDoc(therapistRef, {
                availabilityData: values
            });
            toast({
                title: "Availability Updated",
                description: "Your schedule has been successfully saved.",
            });
        } catch (error) {
            console.error("Error updating availability:", error);
            toast({
                variant: "destructive",
                title: "Update Failed",
                description: "There was a problem saving your schedule. Please try again."
            });
        } finally {
            setIsLoading(false);
        }
    }

    if (isFetching) {
        return <div className="flex justify-center p-8"><Loader2 className="h-8 w-8 animate-spin" /></div>;
    }


    return (
        <Card>
            <CardHeader>
                <CardTitle>Availability Settings</CardTitle>
                <CardDescription>Set your weekly availability for patient sessions. This will determine the time slots patients can request.</CardDescription>
            </CardHeader>
            <CardContent>
                 <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <FormField
                            control={form.control}
                            name="availableDays"
                            render={() => (
                                <FormItem>
                                    <div className="mb-4">
                                        <FormLabel className="text-base">Available Days</FormLabel>
                                        <FormDescription>
                                            Select the days of the week you are available for sessions.
                                        </FormDescription>
                                    </div>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {daysOfWeek.map((item) => (
                                        <FormField
                                            key={item.id}
                                            control={form.control}
                                            name="availableDays"
                                            render={({ field }) => {
                                                return (
                                                <FormItem key={item.id} className="flex flex-row items-start space-x-3 space-y-0">
                                                    <FormControl>
                                                        <Checkbox
                                                            checked={field.value?.includes(item.id)}
                                                            onCheckedChange={(checked) => {
                                                                const currentValue = field.value || [];
                                                                return checked
                                                                ? field.onChange([...currentValue, item.id])
                                                                : field.onChange(
                                                                    currentValue?.filter(
                                                                        (value) => value !== item.id
                                                                    )
                                                                    )
                                                            }}
                                                        />
                                                    </FormControl>
                                                    <FormLabel className="font-normal">{item.label}</FormLabel>
                                                </FormItem>
                                                )
                                            }}
                                        />
                                    ))}
                                    </div>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                             <FormField
                                control={form.control}
                                name="startTime"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Working Hours Start</FormLabel>
                                        <FormControl>
                                            <Input type="time" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name="endTime"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Working Hours End</FormLabel>
                                        <FormControl>
                                            <Input type="time" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <Button type="submit" disabled={isLoading}>
                             {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Save Availability
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}
