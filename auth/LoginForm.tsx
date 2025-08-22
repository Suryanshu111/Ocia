
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import Link from "next/link";
import {
  signInWithEmailAndPassword,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  ConfirmationResult,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  sendEmailVerification,
  User,
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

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
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Logo } from "../icons/Logo";
import { Separator } from "../ui/separator";
import { auth, db } from "@/lib/firebase";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { getUserRole } from "@/lib/user-role";

const emailPasswordSchema = z.object({
  email: z.string().email({ message: "Invalid email address." }),
  password: z.string().min(1, { message: "Password is required." }),
});

const otpSchema = z.object({
  countryCode: z.string().min(1, { message: "Required" }),
  phone: z.string().min(10, { message: "Invalid phone number." }),
  otp: z.string().optional(),
});

const countryCodes = [
  { value: "+1", label: "USA (+1)" },
  { value: "+44", label: "UK (+44)" },
  { value: "+1-CAN", label: "Canada (+1)" },
  { value: "+61", label: "Australia (+61)" },
  { value: "+91", label: "India (+91)" },
];

declare global {
  interface Window {
    recaptchaVerifier?: RecaptchaVerifier;
    confirmationResult?: ConfirmationResult;
  }
}

export function LoginForm() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [confirmationResult, setConfirmationResult] =
    useState<ConfirmationResult | null>(null);

  const emailPasswordForm = useForm<z.infer<typeof emailPasswordSchema>>({
    resolver: zodResolver(emailPasswordSchema),
    defaultValues: { email: "", password: "" },
  });

  const otpForm = useForm<z.infer<typeof otpSchema>>({
    resolver: zodResolver(otpSchema),
    defaultValues: { countryCode: "+1", phone: "", otp: "" },
  });

  useEffect(() => {
    if (typeof window !== "undefined" && !window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(
        auth,
        "recaptcha-container",
        {
          size: "invisible",
          callback: (response: any) => {},
        }
      );
    }
  }, []);

  const handleResendVerification = async (user: User) => {
    setIsLoading(true);
    try {
        await sendEmailVerification(user);
        toast({
            title: "Verification Link Sent",
            description: "A new verification link has been sent to your email address.",
        });
    } catch (error) {
        console.error("Resend verification error:", error);
        toast({
            variant: "destructive",
            title: "Error",
            description: "Failed to send a new verification link. Please try again.",
        });
    } finally {
        setIsLoading(false);
    }
  };


  async function onEmailPasswordSubmit(
    values: z.infer<typeof emailPasswordSchema>
  ) {
    setIsLoading(true);
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        values.email,
        values.password
      );
      
      if (!userCredential.user.emailVerified) {
        const user = userCredential.user;
        await signOut(auth); // Sign out the user immediately
        toast({
            variant: "destructive",
            title: "Email Not Verified",
            description: "Please check your inbox to verify your email address.",
            action: (
              <Button 
                variant="secondary"
                onClick={() => handleResendVerification(user)}
              >
                Resend Link
              </Button>
            ),
        });
        setIsLoading(false);
        return; 
      }
      
      // If email is verified, the onAuthStateChanged listener on the login page 
      // will handle redirection automatically.

    } catch (error: any) {
      console.error("Login error:", error);
      let description = "An unexpected error occurred. Please try again.";
      if (error.code === 'auth/invalid-credential') {
        description = "Invalid email or password. Please try again.";
      } else if (error.code === 'auth/network-request-failed') {
        description = "Network error. Please check your internet connection and ensure Firebase configuration is correct.";
      }
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: description,
      });
    } finally {
        // We only set loading to false here on error, because on success, 
        // the page will redirect, unmounting the component.
        if (auth.currentUser === null) {
            setIsLoading(false);
        }
    }
  }

  async function onOtpSubmit(values: z.infer<typeof otpSchema>) {
    setIsLoading(true);

    let phoneNumber = values.phone;
    if (values.countryCode === "+1-CAN") {
      phoneNumber = "+1" + values.phone;
    } else {
      phoneNumber = values.countryCode + values.phone;
    }

    if (!otpSent) {
      try {
        const verifier = window.recaptchaVerifier!;
        const result = await signInWithPhoneNumber(auth, phoneNumber, verifier);
        setConfirmationResult(result);
        setOtpSent(true);
        toast({
          title: "OTP Sent",
          description: `A verification code has been sent to ${phoneNumber}.`,
        });
      } catch (error) {
        console.error("OTP send error:", error);
        toast({
          variant: "destructive",
          title: "Failed to Send OTP",
          description:
            "Please check the phone number and try again. Ensure reCAPTCHA is working.",
        });
      } finally {
        setIsLoading(false);
      }
    } else {
      if (confirmationResult && values.otp) {
        try {
          await confirmationResult.confirm(values.otp);
          // The onAuthStateChanged listener on the login page will handle redirection.
        } catch (error) {
          console.error("OTP verification error:", error);
          toast({
            variant: "destructive",
            title: "Login Failed",
            description: "The OTP is incorrect. Please try again.",
          });
        } finally {
          setIsLoading(false);
        }
      }
    }
  }

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    const provider = new GoogleAuthProvider();
    try {
        await signInWithPopup(auth, provider);
        // Successful login will be handled by the onAuthStateChanged listener
        // on the login page, which will redirect the user.
    } catch (error: any) {
        console.error("Google Sign-In Error:", error);
        toast({
            variant: "destructive",
            title: "Google Sign-In Failed",
            description: error.message || "Could not sign in with Google. Please try again.",
        });
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-sm shadow-none border-none">
      <div id="recaptcha-container"></div>
      <Link href="/" className="flex items-center justify-center gap-2">
        <Logo className="h-10 w-10 text-primary" />
        <span className="font-bold text-2xl bg-gradient-to-r from-primary to-accent-foreground text-transparent bg-clip-text">
          Ocia
        </span>
      </Link>
      <CardHeader className="text-center">
        <CardTitle className="text-3xl font-headline">Welcome Back</CardTitle>
        <CardDescription>
          Log in to continue your journey to clearer communication.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="email" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="email">Email & Password</TabsTrigger>
            <TabsTrigger value="otp">Phone OTP</TabsTrigger>
          </TabsList>
          <TabsContent value="email">
            <Form {...emailPasswordForm}>
              <form
                onSubmit={emailPasswordForm.handleSubmit(onEmailPasswordSubmit)}
                className="space-y-6 pt-4"
              >
                <FormField
                  control={emailPasswordForm.control}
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
                  control={emailPasswordForm.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <div className="flex justify-between items-center">
                        <FormLabel>Password</FormLabel>
                        <Link href="/forgot-password" passHref>
                          <Button
                            variant="link"
                            className="h-auto p-0 text-sm"
                          >
                            Forgot Password?
                          </Button>
                        </Link>
                      </div>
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
                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  disabled={isLoading}
                >
                  {isLoading && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  Login
                </Button>
              </form>
            </Form>
          </TabsContent>
          <TabsContent value="otp">
            <Form {...otpForm}>
              <form
                onSubmit={otpForm.handleSubmit(onOtpSubmit)}
                className="space-y-6 pt-4"
              >
                <FormItem>
                  <FormLabel>Phone Number</FormLabel>
                  <div className="flex gap-2">
                    <FormField
                      control={otpForm.control}
                      name="countryCode"
                      render={({ field }) => (
                        <FormItem className="w-1/3">
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            disabled={isLoading || otpSent}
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
                      control={otpForm.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem className="w-2/3">
                          <FormControl>
                            <Input
                              placeholder="5551234567"
                              {...field}
                              disabled={isLoading || otpSent}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormMessage>
                    {otpForm.formState.errors.phone?.message ||
                      otpForm.formState.errors.countryCode?.message}
                  </FormMessage>
                </FormItem>
                {otpSent && (
                  <FormField
                    control={otpForm.control}
                    name="otp"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Verification Code</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="123456"
                            {...field}
                            disabled={isLoading}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  disabled={isLoading}
                >
                  {isLoading && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  {otpSent ? "Verify OTP" : "Send OTP"}
                </Button>
              </form>
            </Form>
          </TabsContent>
        </Tabs>
        <Separator className="my-6" />
        <Button
          variant="outline"
          className="w-full"
          size="lg"
          disabled={isLoading}
          onClick={handleGoogleSignIn}
        >
          Continue with Google
        </Button>
      </CardContent>
      <CardFooter className="flex flex-col gap-4 text-center">
        <p className="text-sm text-muted-foreground">
          Don't have an account?{" "}
          <Link href="/signup" passHref>
            <Button variant="link" className="p-0 h-auto" disabled={isLoading}>
              Sign up
            </Button>
          </Link>
        </p>
         <p className="text-sm text-muted-foreground">
          or{" "}
          <Link href="/" passHref>
            <Button variant="link" className="p-0 h-auto" disabled={isLoading}>
              Back to Home
            </Button>
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}

    