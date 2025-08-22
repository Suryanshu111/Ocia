
"use client";

import { useState, useEffect, useMemo } from "react";
import {
  LayoutDashboard,
  CalendarCheck,
  CalendarClock,
  User,
  Users,
  Wallet,
  BookText,
  LifeBuoy,
  FileClock,
  MessageSquare,
} from "lucide-react";
import { collection, query, where, onSnapshot, DocumentData, Timestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/hooks/use-auth";

import DashboardLayout from "../DashboardLayout";
import DashboardHome from "./DashboardHome";
import AppointmentRequests from "./AppointmentRequests";
import MySessions from "./MySessions";
import ProfileSettings from "./ProfileSettings";
import PatientProfiles from "./PatientProfiles";
import { Loader2 } from "lucide-react";
import AvailabilitySettings from "./AvailabilitySettings";
import Messaging from "./Messaging";


type ActiveView =
  | "dashboard"
  | "requests"
  | "sessions"
  | "availability"
  | "patients"
  | "notes"
  | "payments"
  | "settings"
  | "support"
  | "messages";

interface Appointment extends DocumentData {
    id: string;
    status: "Pending" | "Approved" | "Rejected";
    sessionTimestamp: string; // Keep as string from Firestore
    patientId: string;
    patientName: string;
    videoRoomUrl: string;
}

const PlaceholderComponent = ({ title }: { title: string }) => (
    <div className="flex h-full items-center justify-center rounded-lg border border-dashed p-12 text-center text-muted-foreground">
        {title} - Coming Soon
    </div>
);

export default function TherapistDashboard() {
  const { user, loading: authLoading } = useAuth();
  const therapistName = user?.displayName || "Therapist";
  const [activeView, setActiveView] = useState<ActiveView>("dashboard");
  
  const [pendingRequests, setPendingRequests] = useState<Appointment[]>([]);
  const [upcomingSessions, setUpcomingSessions] = useState<Appointment[]>([]);
  const [activePatientCount, setActivePatientCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      if(!authLoading) setIsLoading(false);
      return;
    };

    setIsLoading(true);
    const q = query(collection(db, "appointments"), where("therapistId", "==", user.uid));

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const now = new Date();
      const allAppointments: Appointment[] = [];
      querySnapshot.forEach((doc) => {
        allAppointments.push({ id: doc.id, ...doc.data() } as Appointment);
      });

      const pending = allAppointments.filter(app => app.status === "Pending");
      const upcoming = allAppointments
        .filter(app => app.status === "Approved" && new Date(app.sessionTimestamp) > now)
        .sort((a,b) => new Date(a.sessionTimestamp).getTime() - new Date(b.sessionTimestamp).getTime());
      
      const uniquePatientIds = new Set(
        allAppointments
          .filter(app => app.status === 'Approved')
          .map(app => app.patientId)
      );

      setPendingRequests(pending);
      setUpcomingSessions(upcoming);
      setActivePatientCount(uniquePatientIds.size);
      setIsLoading(false);
    }, (error) => {
      console.error("Error fetching appointments: ", error);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, [user, authLoading]);

  const sidebarNavItems = [
    { title: "Dashboard", icon: LayoutDashboard, view: "dashboard" },
    { title: "Session Requests", icon: CalendarCheck, view: "requests", badge: pendingRequests.length > 0 ? pendingRequests.length : undefined },
    { title: "My Sessions", icon: CalendarClock, view: "sessions" },
    { title: "Messages", icon: MessageSquare, view: "messages" },
    { title: "Patients", icon: Users, view: "patients" },
    { title: "Availability", icon: FileClock, view: "availability" },
    { title: "Session Notes", icon: BookText, view: "notes" },
    { title: "Payments", icon: Wallet, view: "payments" },
    { title: "Profile Settings", icon: User, view: "settings" },
    { title: "Support", icon: LifeBuoy, view: "support" },
  ];
  
  const renderContent = () => {
    if (isLoading || authLoading) {
        return <div className="flex h-full w-full items-center justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>
    }

    switch (activeView) {
      case "dashboard":
        return <DashboardHome 
            setActiveView={setActiveView} 
            pendingCount={pendingRequests.length}
            upcomingCount={upcomingSessions.length}
            patientCount={activePatientCount}
        />;
      case "requests":
        return <AppointmentRequests requests={pendingRequests} />;
      case "sessions":
        return <MySessions sessions={upcomingSessions} />;
      case "messages":
        return <Messaging />;
      case "patients":
        return <PatientProfiles />;
      case "availability":
        return <AvailabilitySettings />;
      case "notes":
        return <PlaceholderComponent title="Session Notes" />;
      case "payments":
        return <PlaceholderComponent title="Payments & Earnings" />;
      case "settings":
        return <ProfileSettings />;
      case "support":
        return <PlaceholderComponent title="Support & Help" />;
      default:
        return <DashboardHome 
            setActiveView={setActiveView} 
            pendingCount={pendingRequests.length}
            upcomingCount={upcomingSessions.length}
            patientCount={activePatientCount}
        />;
    }
  };

  const updatedSidebarNavItems = sidebarNavItems.map(item => ({
    ...item,
    onClick: () => setActiveView(item.view as ActiveView),
    isActive: activeView === item.view
  }));

  return (
    <DashboardLayout
      sidebarNavItems={updatedSidebarNavItems}
      userName={therapistName}
      userRole="Therapist"
    >
      {renderContent()}
    </DashboardLayout>
  );
}
