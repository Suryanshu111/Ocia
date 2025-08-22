import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";
import Image from "next/image";

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2">
      <div className="h-full flex flex-col items-center justify-center p-4">
        <ForgotPasswordForm />
      </div>
      <div className="hidden lg:flex flex-col items-center justify-center bg-secondary/30 relative">
        <Image 
          src="https://images.unsplash.com/photo-1533794309903-a2b161411543?q=80&w=1200&auto=format&fit=crop"
          alt="A person looking thoughtful"
          fill
          className="object-cover"
          data-ai-hint="person thoughtful"
        />
        <div className="absolute inset-0 bg-primary/20"></div>
        <div className="relative z-10 text-white text-center max-w-md p-8 bg-black/50 rounded-lg backdrop-blur-sm">
          <h2 className="text-3xl font-bold font-headline">"Sometimes we need a little help to find our way back."</h2>
           <p className="mt-4 text-lg">- Ocia Support</p>
        </div>
      </div>
    </div>
  );
}
