
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
  signInWithPopup,
  GoogleAuthProvider,
  fetchSignInMethodsForEmail,
  signOut,
} from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";

import { Button } from "@/components/ui/button";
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
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Logo } from "../icons/Logo";
import { Separator } from "../ui/separator";
import { auth, db } from "@/lib/firebase";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { getUserRole } from "@/lib/user-role";

const formSchema = z
  .object({
    fullName: z
      .string()
      .min(2, { message: "Full name must be at least 2 characters." }),
    email: z.string().email({ message: "Invalid email address." }),
    phone: z.string().min(10, { message: "Invalid phone number." }),
    password: z
      .string()
      .min(8, { message: "Password must be at least 8 characters." }),
    confirmPassword: z.string(),
    terms: z.boolean().default(false).refine(val => val === true, {
      message: "You must accept the terms and conditions."
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

export function SignupForm() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    try {
      // Check if this email is the designated admin email
      const adminEmail = "suryanshupathak@gmail.com";
      const isAdminSignUp = values.email.toLowerCase() === adminEmail.toLowerCase();

      // Create the user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        values.email,
        values.password
      );
      const user = userCredential.user;

      // Update the user's profile with their full name
      await updateProfile(user, { displayName: values.fullName });

      // Create the corresponding document in the correct Firestore collection
      if (isAdminSignUp) {
        // If it's the admin, create a record in the 'users' collection
        await setDoc(doc(db, "users", user.uid), {
          fullName: values.fullName,
          email: values.email,
          role: 'admin',
          createdAt: serverTimestamp(),
        });
      } else {
        // Otherwise, create a record in the 'patients' collection
        await setDoc(doc(db, "patients", user.uid), {
          fullName: values.fullName,
          email: values.email,
          phone: values.phone,
          role: "patient",
          status: 'active',
          createdAt: serverTimestamp(),
        });
      }

      // Send the verification email
      await sendEmailVerification(user);
      
      // Sign the user out to force them to log in after verification
      await signOut(auth);

      toast({
        title: "Verification Email Sent!",
        description:
          "Please check your inbox to verify your email address, then you can log in.",
      });
      
      router.push('/login');

    } catch (error: any) {
      console.error("Signup error:", error);
      let description = "An unexpected error occurred. Please try again.";
      if (error.code === "auth/email-already-in-use") {
        try {
          const methods = await fetchSignInMethodsForEmail(auth, values.email);
          if (methods.includes(GoogleAuthProvider.PROVIDER_ID)) {
            description = "This email is registered with Google. Please log in using the 'Continue with Google' button.";
          } else {
            description = "This email is already registered. Please try logging in instead.";
          }
        } catch (fetchError) {
          description = "This email is already registered. Please try logging in instead.";
        }
      }
      toast({
        variant: "destructive",
        title: "Signup Failed",
        description: description,
      });
    } finally {
      setIsLoading(false);
    }
  }

  const handleGoogleSignUp = async () => {
    setIsLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      // Check if the user already exists in any of our role collections
      const { role } = await getUserRole(user.uid);

      if (role) {
         // User already exists, just log them in.
         toast({ title: "Welcome back!", description: "You have been logged in successfully." });
      } else {
          // New Google user, create a patient record for them
          await setDoc(doc(db, "patients", user.uid), {
              fullName: user.displayName,
              email: user.email,
              phone: user.phoneNumber || "",
              role: "patient",
              status: 'active',
              createdAt: serverTimestamp(),
          });
          toast({
            title: "Account Created!",
            description: "You've successfully signed up with Google.",
          });
      }
      // Redirect based on role after login/signup
      const newRoleCheck = await getUserRole(user.uid);
      if (newRoleCheck.role === 'patient') {
        router.push("/dashboard/patient");
      } else {
        router.push("/"); // Fallback
      }

    } catch (error: any) {
      console.error("Google Sign-Up Error:", error);
      toast({
          variant: "destructive",
          title: "Google Sign-Up Failed",
          description: error.message || "Could not sign up with Google. Please try again or use another method.",
      });
    } finally {
        setIsLoading(false);
    }
  };


  return (
    <Card className="w-full max-w-lg shadow-none border-none my-8">
      <Link href="/" className="flex items-center justify-center gap-2">
        <Logo className="h-10 w-10 text-primary" />
        <span className="font-bold text-2xl bg-gradient-to-r from-primary to-accent-foreground text-transparent bg-clip-text">
          Ocia
        </span>
      </Link>
      <CardHeader className="text-center">
        <CardTitle className="text-3xl font-headline">
          Create Your Account
        </CardTitle>
        <CardDescription>
         To get started, please create an account. Are you a therapist?{' '}
          <Link href="/careers" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
            Apply here.
          </Link>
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
                    <Input
                      placeholder="John Doe"
                      {...field}
                      disabled={isLoading}
                    />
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
                    <Input
                      placeholder="you@example.com"
                      {...field}
                      disabled={isLoading}
                    />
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
                    <Input
                      placeholder="+1 (555) 123-4567"
                      {...field}
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      placeholder="••••••••"
                      {...field}
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Confirm Password</FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      placeholder="••••••••"
                      {...field}
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="terms"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 shadow-sm">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      disabled={isLoading}
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>Accept terms and conditions</FormLabel>
                    <FormDescription>
                      You agree to our <Link href="/terms" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">Terms of Service</Link> and Privacy Policy.
                    </FormDescription>
                    <FormMessage />
                  </div>
                </FormItem>
              )}
            />
            <Button
              type="submit"
              className="w-full"
              size="lg"
              disabled={isLoading}
            >
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create Account
            </Button>
          </form>
        </Form>
        <Separator className="my-6" />
        <Button
          variant="outline"
          className="w-full"
          size="lg"
          disabled={isLoading}
          onClick={handleGoogleSignUp}
        >
          Sign up with Google
        </Button>
      </CardContent>
      <CardFooter className="justify-center">
        <p className="text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" passHref>
            <Button variant="link" className="p-0 h-auto" disabled={isLoading}>
              Log in
            </Button>
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
