
"use client";

import { useRole } from "@/hooks/use-role";
import { Loader2, ShieldAlert } from "lucide-react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";

export default function AdminRouteGuard({ children }: { children: React.ReactNode }) {
    const { role, loading } = useRole();
    const router = useRouter();

    if (loading) {
        return (
            <div className="flex h-screen w-full items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        );
    }

    if (role !== 'admin') {
        return (
            <div className="flex h-screen w-full items-center justify-center bg-secondary/30 p-4">
                <Card className="max-w-md text-center">
                    <CardHeader>
                        <div className="mx-auto bg-destructive/10 rounded-full p-4 w-fit mb-4">
                            <ShieldAlert className="h-12 w-12 text-destructive" />
                        </div>
                        <CardTitle className="text-3xl font-headline">Access Denied</CardTitle>
                        <CardDescription>You do not have the necessary permissions to view this page.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button onClick={() => router.push('/')}>
                            Return to Homepage
                        </Button>
                    </CardContent>
                </Card>
            </div>
        );
    }
    
    return <>{children}</>;
}
