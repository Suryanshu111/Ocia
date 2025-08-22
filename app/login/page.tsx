
"use client";

import { LoginForm } from "@/components/auth/LoginForm";
import Image from "next/image";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";
import { getUserRole } from "@/lib/user-role";
import { useToast } from "@/hooks/use-toast";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function LoginPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    // This effect runs when the auth state changes.
    // If the user is successfully logged in (and not loading),
    // we determine their role and redirect them to the correct dashboard.
    if (!loading && user) {
      getUserRole(user.uid).then(({role, data}) => {
          if (role) {
            switch (role) {
                case 'admin':
                    router.push('/dashboard/admin');
                    break;
                case 'therapist':
                    router.push('/dashboard/therapist');
                    break;
                case 'patient':
                    router.push('/dashboard/patient');
                    break;
                default:
                    // Fallback for safety, though role should be defined.
                    router.push('/'); 
            }
          } else {
            // User is authenticated but has no valid role.
            // This can happen if a therapist's application is pending or rejected.
            if (data?.role === 'therapist' && data?.status !== 'approved') {
                 toast({
                    variant: 'destructive',
                    title: 'Application Pending',
                    description: 'Your application is still under review. You will be notified once it is approved.',
                    duration: 5000,
                });
            } else {
                 toast({
                    variant: 'destructive',
                    title: 'Access Denied',
                    description: 'You do not have a role assigned. Please contact support.',
                });
            }
            signOut(auth); // Sign out the user as they shouldn't have access.
          }
      });
    }
  }, [user, loading, router, toast]);


  if (loading || user) {
     // Display a loading indicator while we're checking the auth state
     // or waiting for the redirect to complete.
     return (
        <div className="flex h-screen w-full items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin" />
            <p className="ml-2">Loading...</p>
        </div>
    );
  }

  // If not loading and no user is logged in, show the login form.
  return (
    <div className="h-screen w-full grid lg:grid-cols-2">
      <div className="flex items-center justify-center py-12">
        <LoginForm />
      </div>
      <div className="hidden bg-muted lg:block relative">
        <Image
          src="https://images.unsplash.com/photo-1596701981665-1393a531f24d?q=80&w=1200&auto=format&fit=crop"
          alt="Woman smiling"
          fill
          className="h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
          data-ai-hint="woman smiling"
        />
      </div>
    </div>
  );
}
