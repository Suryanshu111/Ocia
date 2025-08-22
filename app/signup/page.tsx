import { SignupForm } from "@/components/auth/SignupForm";
import Image from "next/image";

export default function SignupPage() {
    return (
      <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-5">
        <div className="h-full flex flex-col items-center justify-center p-4 lg:col-span-2">
          <SignupForm />
        </div>
        <div className="hidden lg:flex flex-col items-center justify-center bg-secondary/30 relative lg:col-span-3">
          <Image 
            src="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1200&auto=format&fit=crop"
            alt="People collaborating"
            fill
            className="object-cover"
            data-ai-hint="people collaborating"
          />
          <div className="absolute inset-0 bg-primary/20"></div>
          <div className="relative z-10 text-white text-center max-w-md p-8 bg-black/50 rounded-lg backdrop-blur-sm">
            <h2 className="text-3xl font-bold font-headline">"Join a community dedicated to empowering voices."</h2>
             <p className="mt-4 text-lg">- The Ocia Team</p>
          </div>
        </div>
      </div>
    );
  }
