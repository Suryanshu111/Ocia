
"use client";

import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  CalendarPlus,
  CalendarCheck,
  BookOpen,
  User,
  HelpCircle,
  MessageSquare,
} from "lucide-react";
import DashboardLayout from "../DashboardLayout";
import { useAuth } from "@/hooks/use-auth";
import BookSessionPage from "@/app/book-session/page";
import ProfileView from "./ProfileView";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import BookedSessions from "./BookedSessions";
import Homework from "./Homework";
import Messaging from "./Messaging";
import ProgressChart from "./ProgressChart";

type ActiveView =
  | "dashboard"
  | "book"
  | "sessions"
  | "homework"
  | "profile"
  | "support"
  | "messages";

const PlaceholderComponent = ({ title }: { title: string }) => (
    <div className="flex h-full items-center justify-center rounded-lg border border-dashed p-12 text-center text-muted-foreground">
        {title} - Coming Soon
    </div>
);


export default function PatientDashboard() {
  const { user } = useAuth();
  const router = useRouter();
  const patientName = user?.displayName || "Patient";
  const [activeView, setActiveView] = useState<ActiveView>("dashboard");

  const sidebarNavItems = [
    { title: "Dashboard", icon: LayoutDashboard, view: "dashboard" },
    { title: "Book a Session", icon: CalendarPlus, view: "book" },
    { title: "My Sessions", icon: CalendarCheck, view: "sessions" },
    { title: "Messages", icon: MessageSquare, view: "messages", badge: undefined },
    { title: "Homework", icon: BookOpen, view: "homework" },
    { title: "Profile", icon: User, view: "profile" },
    { title: "Support", icon: HelpCircle, view: "support" },
  ];

  const renderContent = () => {
    switch (activeView) {
      case "book":
        return <BookSessionPage />;
      case "sessions":
        return (
            <Card>
              <CardHeader>
                <CardTitle>Your Upcoming & Past Sessions</CardTitle>
              </CardHeader>
              <CardContent>
                <BookedSessions />
              </CardContent>
            </Card>
        )
      case "messages":
        return <Messaging />;
      case "homework":
        return <Homework />;
      case "profile":
        return <ProfileView />;
      case "support":
        return <PlaceholderComponent title="Support" />;
      case "dashboard":
      default:
        return (
          <div className="space-y-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold">Welcome, {patientName.split(" ")[0]}!</h1>
              <p className="text-muted-foreground">Here's a look at your therapy journey.</p>
            </div>
            <div className="grid lg:grid-cols-2 gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Next Session</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <BookedSessions />
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Your Progress</CardTitle>
                        <CardDescription>A visual look at your improvement over time.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ProgressChart />
                    </CardContent>
                </Card>
            </div>
          </div>
        );
    }
  };

  const updatedSidebarNavItems = sidebarNavItems.map((item) => ({
    ...item,
    onClick: () => setActiveView(item.view as ActiveView),
    isActive: activeView === item.view,
  }));

  return (
    <DashboardLayout
      sidebarNavItems={updatedSidebarNavItems}
      userName={patientName}
      userRole="Patient"
    >
      {renderContent()}
    </DashboardLayout>
  );
}
