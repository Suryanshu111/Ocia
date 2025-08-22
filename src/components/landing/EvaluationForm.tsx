
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2 } from "lucide-react";
import { Textarea } from "../ui/textarea";

const countryCodes = [
  { value: "+1", label: "USA (+1)" },
  { value: "+44", label: "UK (+44)" },
  { value: "+1-CAN", label: "Canada (+1)" },
  { value: "+61", label: "Australia (+61)" },
  { value: "+91", label: "India (+91)" },
];


const formSchema = z.object({
  fullName: z.string().min(2, { message: "Full name is required." }),
  email: z.string().email({ message: "Invalid email address." }),
  countryCode: z.string().min(1, { message: "Required" }),
  phone: z.string().min(10, { message: "Invalid phone number." }),
  age: z.string().min(1, { message: "Please enter an age."}),
  concern: z.string().min(1, { message: "Please select a concern."}),
  problemDescription: z.string().optional(),
});

export default function EvaluationForm() {
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            fullName: "",
            email: "",
            countryCode: "+1",
            phone: "",
            age: "",
            concern: "",
            problemDescription: "",
        },
    });

    async function onSubmit(values: z.infer<typeof formSchema>) {
        setIsLoading(true);
        try {
            await addDoc(collection(db, "evaluations"), {
                ...values,
                status: "new",
                submittedAt: serverTimestamp(),
            });

            toast({
                title: "Evaluation Request Sent!",
                description: "We've received your request and will be in touch shortly.",
            });
            form.reset();
        } catch (error) {
            console.error("Error submitting evaluation:", error);
            toast({
                variant: "destructive",
                title: "Submission Error",
                description: "There was a problem submitting your request. Please try again.",
            });
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <section id="evaluation-form" className="py-16 md:py-24 bg-card">
            <div className="container">
                <Card className="max-w-2xl mx-auto">
                    <CardHeader className="text-center">
                        <CardTitle className="text-3xl md:text-4xl font-headline">Start Your Journey With a Free Evaluation</CardTitle>
                        <CardDescription className="md:text-lg mt-2">
                            Fill out the form below and one of our specialists will get back to you.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <FormField
                                    control={form.control}
                                    name="fullName"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Full Name</FormLabel>
                                            <FormControl>
                                                <Input placeholder="e.g., Jane Doe" {...field} disabled={isLoading} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="email"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Email Address</FormLabel>
                                            <FormControl>
                                                <Input placeholder="you@example.com" {...field} disabled={isLoading} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormItem>
                                    <FormLabel>Phone Number</FormLabel>
                                    <div className="flex gap-2">
                                        <FormField
                                        control={form.control}
                                        name="countryCode"
                                        render={({ field }) => (
                                            <FormItem className="w-1/3">
                                            <Select
                                                onValueChange={field.onChange}
                                                defaultValue={field.value}
                                                disabled={isLoading}
                                            >
                                                <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Country" />
                                                </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                {countryCodes.map((country) => (
                                                    <SelectItem
                                                    key={country.label}
                                                    value={country.value}
                                                    >
                                                    {country.label}
                                                    </SelectItem>
                                                ))}
                                                </SelectContent>
                                            </Select>
                                            </FormItem>
                                        )}
                                        />
                                        <FormField
                                        control={form.control}
                                        name="phone"
                                        render={({ field }) => (
                                            <FormItem className="w-2/3">
                                            <FormControl>
                                                <Input
                                                placeholder="5551234567"
                                                {...field}
                                                disabled={isLoading}
                                                />
                                            </FormControl>
                                            </FormItem>
                                        )}
                                        />
                                    </div>
                                    <FormMessage>
                                        {form.formState.errors.phone?.message ||
                                        form.formState.errors.countryCode?.message}
                                    </FormMessage>
                                </FormItem>

                                <FormField
                                    control={form.control}
                                    name="age"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Age of Person Seeking Therapy</FormLabel>
                                            <FormControl>
                                                <Input placeholder="e.g., 5" {...field} disabled={isLoading} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="concern"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Primary Speech Concern</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isLoading}>
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select a concern" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    <SelectItem value="speech-delay">Speech Delay</SelectItem>
                                                    <SelectItem value="stuttering">Stuttering</SelectItem>
                                                    <SelectItem value="lisp">Lisp</SelectItem>
                                                    <SelectItem value="autism">Autism Spectrum Disorder</SelectItem>
                                                    <SelectItem value="aphasia">Aphasia</SelectItem>
                                                    <SelectItem value="apraxia">Apraxia</SelectItem>
                                                    <SelectItem value="accent-reduction">Accent Reduction</SelectItem>
                                                    <SelectItem value="other">Other</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="problemDescription"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Problem Description (Optional)</FormLabel>
                                            <FormControl>
                                                <Textarea placeholder="Please describe the problem in more detail..." {...field} disabled={isLoading} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    Submit for Evaluation
                                </Button>
                            </form>
                        </Form>
                    </CardContent>
                </Card>
            </div>
        </section>
    );
}
