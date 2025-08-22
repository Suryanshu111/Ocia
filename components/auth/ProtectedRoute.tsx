
"use client";

import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useEffect } from "react";
import { useRole } from "@/hooks/use-role";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const { user, loading: authLoading } = useAuth();
    const { role, loading: roleLoading } = useRole();
    const router = useRouter();

    const loading = authLoading || roleLoading;

    useEffect(() => {
        if (!loading && !user) {
            router.push('/login');
        }
    }, [user, loading, router]);

    if (loading) {
        return (
            <div className="flex h-screen w-full items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        );
    }

    if (!user) {
        return null; // Redirect will happen in the effect
    }

    return <>{children}</>;
}
