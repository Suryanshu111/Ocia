
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CalendarCheck, CalendarClock, Users, ArrowRight } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

interface DashboardHomeProps {
  setActiveView: (view: any) => void;
  pendingCount: number;
  upcomingCount: number;
  patientCount: number;
}

export default function DashboardHome({ setActiveView, pendingCount, upcomingCount, patientCount }: DashboardHomeProps) {
    const { user } = useAuth();
    const therapistName = user?.displayName?.split(" ")[0] || "Therapist";
    
    const stats = [
        { title: "Pending Requests", value: pendingCount, icon: <CalendarCheck className="w-8 h-8 text-primary" />, view: "requests" },
        { title: "Upcoming Sessions", value: upcomingCount, icon: <CalendarClock className="w-8 h-8 text-primary" />, view: "sessions" },
        { title: "Active Patients", value: patientCount, icon: <Users className="w-8 h-8 text-primary" />, view: "patients" },
    ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent-foreground text-transparent bg-clip-text pb-2">Welcome Back, {therapistName}!</h1>
        <p className="text-muted-foreground">Here's a snapshot of your practice today.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
            <Card key={stat.title} className="flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <CardHeader>
                    <div className="flex items-start justify-between">
                        <div>
                            <CardTitle>{stat.title}</CardTitle>
                            <p className="text-4xl font-bold mt-2">{stat.value}</p>
                        </div>
                        {stat.icon}
                    </div>
                </CardHeader>
                <CardContent className="mt-auto">
                     <Button variant="ghost" className="p-0 h-auto text-sm group" onClick={() => setActiveView(stat.view)}>
                        View {stat.title}
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                </CardContent>
            </Card>
        ))}
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Manage your schedule and patient interactions.</CardDescription>
        </CardHeader>
        <CardContent className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
          <Button size="lg" onClick={() => setActiveView('requests')}>Review Requests</Button>
          <Button size="lg" variant="outline" onClick={() => setActiveView('settings')}>Edit Profile</Button>
        </CardContent>
      </Card>

    </div>
  );
}
