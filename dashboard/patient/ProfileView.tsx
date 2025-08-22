"use client";

import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Loader2 } from "lucide-react";
import { useState, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import { updateProfile } from "firebase/auth";
import { doc, updateDoc } from "firebase/firestore";
import { db, storage } from "@/lib/firebase";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";

export default function ProfileView() {
    const { user, loading } = useAuth();
    const { toast } = useToast();
    const [displayName, setDisplayName] = useState(user?.displayName || "");
    const [avatarUrl, setAvatarUrl] = useState(user?.photoURL || 'https://placehold.co/200x200.png');
    const [isSaving, setIsSaving] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);


    const handleProfileUpdate = async () => {
        if (!user) return;
        setIsSaving(true);
        try {
            // Update auth profile
            await updateProfile(user, { displayName });
            
            // Update firestore profile
            const patientRef = doc(db, "patients", user.uid);
            await updateDoc(patientRef, { fullName: displayName });

            toast({
                title: "Profile Updated",
                description: "Your display name has been successfully updated.",
            })

        } catch (error) {
            console.error("Error updating profile: ", error);
            toast({
                variant: "destructive",
                title: "Update Failed",
                description: "There was an error updating your profile.",
            })
        } finally {
            setIsSaving(false);
        }
    }

    const handlePhotoUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file || !user) {
            return;
        }

        setIsUploading(true);
        const storageRef = ref(storage, `profile-pictures/${user.uid}`);
        
        try {
            await uploadBytes(storageRef, file);
            const downloadURL = await getDownloadURL(storageRef);

            // Update both Auth and Firestore
            await updateProfile(user, { photoURL: downloadURL });
            const patientRef = doc(db, "patients", user.uid);
            await updateDoc(patientRef, { photoURL: downloadURL });

            setAvatarUrl(downloadURL); // Update the UI immediately

            toast({
                title: "Photo Uploaded",
                description: "Your profile picture has been updated.",
            });
        } catch (error) {
            console.error("Error uploading photo:", error);
            toast({
                variant: "destructive",
                title: "Upload Failed",
                description: "Could not upload your photo. Please check file permissions and try again.",
            });
        } finally {
            setIsUploading(false);
        }
    };
    
    if (loading) {
        return <div className="flex justify-center p-8"><Loader2 className="h-8 w-8 animate-spin" /></div>
    }

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">Your Profile</h1>
            <Card>
                <CardHeader>
                    <CardTitle>Profile Details</CardTitle>
                    <CardDescription>Update your personal information below.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-center gap-4">
                        <Avatar className="w-20 h-20">
                            <AvatarImage src={avatarUrl} />
                            <AvatarFallback>
                               {user?.displayName ? user.displayName.charAt(0) : <User />}
                            </AvatarFallback>
                        </Avatar>
                        <Input 
                            type="file" 
                            ref={fileInputRef} 
                            onChange={handlePhotoUpload}
                            className="hidden" 
                            accept="image/png, image/jpeg"
                        />
                        <Button variant="outline" onClick={() => fileInputRef.current?.click()} disabled={isUploading}>
                           {isUploading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                           Change Photo
                        </Button>
                    </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="displayName">Display Name</Label>
                            <Input id="displayName" value={displayName} onChange={(e) => setDisplayName(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email Address</Label>
                            <Input id="email" defaultValue={user?.email || ""} disabled />
                        </div>
                    </div>
                    <Button onClick={handleProfileUpdate} disabled={isSaving}>
                        {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Update Profile
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}
