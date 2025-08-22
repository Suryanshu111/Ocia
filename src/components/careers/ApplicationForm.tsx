
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { format } from "date-fns";
import { CalendarIcon, Loader2, Info } from "lucide-react";
import { useState } from "react";
import { db, storage, auth } from "@/lib/firebase";
import { doc, setDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile, signOut } from "firebase/auth";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";


const experienceAreas = [
    { id: "school", label: "School" },
    { id: "private-practice", label: "Private Practice" },
]

const availabilityOptions = [
    "5 hours/week",
    "10 hours/week",
    "15 hours/week",
    "20 hours/week",
    "25+ hours/week",
]

const formSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "A valid phone number is required"),
  password: z.string().min(8, { message: "Password must be at least 8 characters." }),
  experience: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one area of experience.",
  }),
  position: z.enum(["school", "private"], {
    required_error: "You need to select a position.",
  }),
  hours: z.string().min(1, "Please select your weekly availability"),
  startDate: z.date({
    required_error: "A start date is required.",
  }),
  licenseLocation: z.string().min(1, "License location is required"),
  international: z.boolean().default(false),
});

export default function ApplicationForm() {
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            password: "",
            experience: [],
            position: undefined,
            hours: "",
            startDate: undefined,
            licenseLocation: "",
            international: false,
        },
    });

    const handleApplicationProcessing = async (values: z.infer<typeof formSchema>, userId: string) => {
        try {
            // Save application to Firestore
            const fullName = `${values.firstName} ${values.lastName}`;
            const applicationData = {
                fullName: fullName,
                email: values.email,
                phone: values.phone,
                experience: values.experience,
                position: values.position,
                hours: values.hours,
                startDate: values.startDate.toISOString(),
                licenseLocation: values.licenseLocation,
                international: values.international,
                status: "pending", // Initial status
                role: "therapist",
                createdAt: new Date().toISOString(),
            };

            await setDoc(doc(db, "therapists", userId), applicationData);
            
        } catch (error) {
            console.error("Error processing application in background:", error);
        }
    };


    async function onSubmit(values: z.infer<typeof formSchema>) {
        setIsLoading(true);
        const fullName = `${values.firstName} ${values.lastName}`;

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, values.email, values.password);
            const user = userCredential.user;

            await updateProfile(user, { displayName: fullName });
            await sendEmailVerification(user);

            // Important: Sign the user out immediately after registration
            await signOut(auth);

            toast({
                title: "Application Submitted!",
                description: "Thank you! Please check your email to verify your account. We will notify you once your application has been approved.",
            });
            
            // This can still run in the background
            handleApplicationProcessing(values, user.uid);
            
            form.reset();

        } catch (error: any) {
            console.error("Application submission failed:", error);
            let description = "There was an error submitting your application. Please try again.";
            if (error.code === 'auth/email-already-in-use') {
                description = "An account with this email already exists. Please use a different email or log in.";
            }
            toast({
                variant: "destructive",
                title: "Submission Failed",
                description: description,
            });
        } finally {
            setIsLoading(false); 
        }
    }


    return (
        <section id="application-form" className="py-16 md:py-24 bg-secondary/50">
            <div className="container max-w-4xl">
                <Card className="shadow-2xl">
                    <CardHeader className="text-center">
                        <CardTitle className="text-3xl md:text-4xl font-headline">Apply to Join Us</CardTitle>
                        <CardDescription className="md:text-lg mt-2 max-w-2xl mx-auto">
                            We're excited to learn more about you. Fill out the form below to start your journey with us.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="p-4 md:p-8">
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
                                    <FormField
                                        control={form.control}
                                        name="firstName"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>First Name</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="Jane" {...field} disabled={isLoading} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="lastName"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Last Name</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="Doe" {...field} disabled={isLoading} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
                                     <FormField
                                        control={form.control}
                                        name="email"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="flex items-center gap-2">
                                                    Email Address
                                                    <TooltipProvider>
                                                        <Tooltip>
                                                            <TooltipTrigger type="button">
                                                                <Info className="h-4 w-4 text-muted-foreground" />
                                                            </TooltipTrigger>
                                                            <TooltipContent>
                                                                <p>This will be used for your account login.</p>
                                                            </TooltipContent>
                                                        </Tooltip>
                                                    </TooltipProvider>
                                                </FormLabel>
                                                <FormControl>
                                                    <Input type="email" placeholder="jane.doe@example.com" {...field} disabled={isLoading} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="phone"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Phone Number</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="(555) 123-4567" {...field} disabled={isLoading} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                <FormField
                                    control={form.control}
                                    name="password"
                                    render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Create a Password</FormLabel>
                                        <FormControl>
                                        <Input type="password" placeholder="••••••••" {...field} disabled={isLoading}/>
                                        </FormControl>
                                        <FormDescription>You will use this to log in to your dashboard.</FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="experience"
                                    render={() => (
                                        <FormItem>
                                            <FormLabel>Experience</FormLabel>
                                            <div className="flex flex-col sm:flex-row gap-4 pt-2">
                                            {experienceAreas.map((item) => (
                                                <FormField
                                                    key={item.id}
                                                    control={form.control}
                                                    name="experience"
                                                    render={({ field }) => {
                                                        return (
                                                        <FormItem key={item.id} className="flex flex-row items-start space-x-3 space-y-0">
                                                            <FormControl>
                                                                <Checkbox
                                                                    checked={field.value?.includes(item.label)}
                                                                    onCheckedChange={(checked) => {
                                                                        const currentValue = field.value || [];
                                                                        const updatedValue = checked
                                                                            ? [...currentValue, item.label]
                                                                            : currentValue.filter((value) => value !== item.label);
                                                                        field.onChange(updatedValue);
                                                                    }}
                                                                    disabled={isLoading}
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

                                <FormField
                                    control={form.control}
                                    name="position"
                                    render={({ field }) => (
                                        <FormItem className="space-y-3">
                                            <FormLabel>Position Applying For</FormLabel>
                                            <FormControl>
                                                <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4" disabled={isLoading}>
                                                <FormItem className="flex items-center space-x-2 space-y-0">
                                                    <FormControl><RadioGroupItem value="school" /></FormControl>
                                                    <FormLabel className="font-normal">School</FormLabel>
                                                </FormItem>
                                                <FormItem className="flex items-center space-x-2 space-y-0">
                                                    <FormControl><RadioGroupItem value="private" /></FormControl>
                                                    <FormLabel className="font-normal">Private Clients</FormLabel>
                                                </FormItem>
                                                </RadioGroup>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
                                     <FormField
                                        control={form.control}
                                        name="hours"
                                        render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Hours Availability</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isLoading}>
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select hours per week" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    {availabilityOptions.map(option => (
                                                        <SelectItem key={option} value={option}>{option}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="startDate"
                                        render={({ field }) => (
                                            <FormItem className="flex flex-col">
                                                <FormLabel>Start Date Availability</FormLabel>
                                                <Popover>
                                                    <PopoverTrigger asChild>
                                                        <FormControl>
                                                        <Button
                                                            variant={"outline"}
                                                            className={cn(
                                                            "w-full pl-3 text-left font-normal",
                                                            !field.value && "text-muted-foreground"
                                                            )}
                                                            disabled={isLoading}
                                                        >
                                                            {field.value ? (
                                                            format(field.value, "PPP")
                                                            ) : (
                                                            <span>Pick a date</span>
                                                            )}
                                                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                                        </Button>
                                                        </FormControl>
                                                    </PopoverTrigger>
                                                    <PopoverContent className="w-auto p-0" align="start">
                                                        <Calendar
                                                            mode="single"
                                                            selected={field.value}
                                                            onSelect={field.onChange}
                                                            disabled={(date) => date < new Date()}
                                                            initialFocus
                                                        />
                                                    </PopoverContent>
                                                </Popover>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                                <FormField
                                    control={form.control}
                                    name="licenseLocation"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>License Location</FormLabel>
                                            <FormControl>
                                                <Input placeholder="e.g., California, USA" {...field} disabled={isLoading} />
                                            </FormControl>
                                            <FormDescription>Please list state(s) and/or country.</FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="international"
                                    render={({ field }) => (
                                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 shadow-sm">
                                        <FormControl>
                                            <Checkbox checked={field.value} onCheckedChange={field.onChange} disabled={isLoading} />
                                        </FormControl>
                                        <div className="space-y-1 leading-none">
                                            <FormLabel>I am able to accept international clients</FormLabel>
                                            <FormDescription>Check this box if you are licensed and able to provide services to clients outside of your primary location.</FormDescription>
                                        </div>
                                        </FormItem>
                                    )}
                                />
                                
                                <div className="text-center pt-4">
                                <Button type="submit" size="lg" className="w-full md:w-auto" disabled={isLoading}>
                                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    Apply to Join Us
                                </Button>
                                </div>
                            </form>
                        </Form>
                    </CardContent>
                </Card>
            </div>
        </section>
    );
}

    
