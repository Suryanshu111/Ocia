
"use client";

import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { User, Loader2 } from "lucide-react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db, storage } from "@/lib/firebase";
import { useEffect, useRef, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { updateProfile } from "firebase/auth";

const profileSchema = z.object({
    fullName: z.string().min(2, "Name is too short."),
    credentials: z.string().min(2, "Credentials are required."),
    bio: z.string().min(10, "Bio must be at least 10 characters.").max(150, "Bio must be under 150 characters."),
    fullBio: z.string().min(50, "Full bio must be at least 50 characters."),
    price: z.coerce.number().min(1, "Price must be a positive number."),
});

export default function ProfileSettings() {
    const { user } = useAuth();
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(true);
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [avatarUrl, setAvatarUrl] = useState(user?.photoURL || 'https://placehold.co/200x200.png');

    const form = useForm<z.infer<typeof profileSchema>>({
        resolver: zodResolver(profileSchema),
        defaultValues: {
            fullName: "",
            credentials: "",
            bio: "",
            fullBio: "",
            price: 85,
        }
    });

    useEffect(() => {
        if (user) {
            setAvatarUrl(user.photoURL || 'https://placehold.co/200x200.png');
            const fetchTherapistData = async () => {
                setIsFetching(true);
                const docRef = doc(db, "therapists", user.uid);
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    const data = docSnap.data();
                    form.reset({
                        fullName: data.fullName || user.displayName || "",
                        credentials: data.credentials || "",
                        bio: data.bio || "",
                        fullBio: data.fullBio || "",
                        price: data.price || 85,
                    });
                     // Also update avatar URL from Firestore if it exists
                    if (data.avatar) {
                        setAvatarUrl(data.avatar);
                    }
                }
                setIsFetching(false);
            };
            fetchTherapistData();
        }
    }, [user, form]);

    const handleAvatarUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file || !user) {
            return;
        }

        setIsUploading(true);
        const storageRef = ref(storage, `profile-pictures/${user.uid}`);
        
        try {
            await uploadBytes(storageRef, file);
            const downloadURL = await getDownloadURL(storageRef);

            await updateProfile(user, { photoURL: downloadURL });
            
            const therapistRef = doc(db, "therapists", user.uid);
            await updateDoc(therapistRef, { avatar: downloadURL });

            setAvatarUrl(downloadURL);

            toast({
                title: "Photo Uploaded",
                description: "Your profile picture has been updated.",
            });
        } catch (error) {
            console.error("Error uploading photo:", error);
            toast({
                variant: "destructive",
                title: "Upload Failed",
                description: "Could not upload your photo. Please try again.",
            });
        } finally {
            setIsUploading(false);
        }
    };


    const onSubmit = async (values: z.infer<typeof profileSchema>) => {
        if (!user) return;
        setIsLoading(true);
        try {
            const therapistRef = doc(db, "therapists", user.uid);
            await updateDoc(therapistRef, {
                ...values,
                status: "approved" // Ensure status remains approved after update
            });
            toast({
                title: "Profile Updated",
                description: "Your public profile has been successfully saved.",
            });
        } catch (error) {
            console.error("Error updating profile:", error);
            toast({
                variant: "destructive",
                title: "Update Failed",
                description: "There was a problem saving your profile. Please try again."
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
                <CardTitle>Profile Settings</CardTitle>
                <CardDescription>This information will be visible to patients on your public profile.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex items-center gap-6 mb-8">
                    <Avatar className="w-24 h-24">
                        <AvatarImage src={avatarUrl} />
                        <AvatarFallback>
                           {user?.displayName ? user.displayName.slice(0, 2) : <User />}
                        </AvatarFallback>
                    </Avatar>
                    <div>
                        <Input 
                            type="file" 
                            ref={fileInputRef} 
                            onChange={handleAvatarUpload}
                            className="hidden" 
                            accept="image/png, image/jpeg"
                        />
                        <Button onClick={() => fileInputRef.current?.click()} disabled={isUploading}>
                            {isUploading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                            Upload New Photo
                        </Button>
                        <p className="text-xs text-muted-foreground mt-2">Recommended: 400x400px</p>
                    </div>
                </div>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormField
                                control={form.control}
                                name="fullName"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Full Name</FormLabel>
                                        <FormControl><Input {...field} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="credentials"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Credentials</FormLabel>
                                        <FormControl><Input placeholder="e.g., M.S., CCC-SLP" {...field} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                         <FormField
                            control={form.control}
                            name="price"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Price per session ($)</FormLabel>
                                    <FormControl><Input type="number" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="bio"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Short Bio</FormLabel>
                                    <FormControl><Textarea placeholder="A brief intro for your profile card (max 150 characters)." {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="fullBio"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Full Bio</FormLabel>
                                    <FormControl><Textarea rows={6} placeholder="Share your experience, approach, and what makes your practice unique." {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        
                        <Button type="submit" size="lg" disabled={isLoading}>
                            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Save Changes
                        </Button>
                    </form>
                </Form>

            </CardContent>
        </Card>
    )
}
