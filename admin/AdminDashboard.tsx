
"use client";

import DashboardLayout from "../DashboardLayout";
import { useAuth } from "@/hooks/use-auth";
import { Users, LayoutDashboard, Newspaper, FileQuestion, ArrowRight } from "lucide-react";
import PendingApprovals from "./PendingApprovals";
import ApprovedTherapists from "./ApprovedTherapists";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import EvaluationRequests from "./EvaluationRequests";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const sidebarNavItemsBase = [
  { title: "Dashboard", href: "/dashboard/admin", icon: LayoutDashboard },
  { title: "Evaluation Requests", href: "/dashboard/admin/evaluation-requests", icon: FileQuestion },
  { title: "User Management", href: "/dashboard/admin/user-management", icon: Users },
  { title: "Blog Management", href: "/dashboard/admin/blog-management", icon: Newspaper },
];

export default function AdminDashboard() {
  const { user } = useAuth();
  const [newRequestsCount, setNewRequestsCount] = useState(0);
  const adminName = user?.displayName || "Admin User";

  useEffect(() => {
    const q = query(collection(db, "evaluations"), where("status", "==", "new"));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      setNewRequestsCount(querySnapshot.size);
    });
    return () => unsubscribe();
  }, []);

  const sidebarNavItems = sidebarNavItemsBase.map(item => 
    item.href === "/dashboard/admin/evaluation-requests"
      ? { ...item, badge: newRequestsCount > 0 ? newRequestsCount : undefined }
      : item
  );


  return (
    <DashboardLayout
      sidebarNavItems={sidebarNavItems}
      userName={adminName}
      userRole="Admin"
    >
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
      <div className="space-y-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>New Evaluation Requests</CardTitle>
              <CardDescription>
                {newRequestsCount > 0 ? `You have ${newRequestsCount} new requests to review.` : "No new requests."}
              </CardDescription>
            </div>
            <Button asChild>
              <Link href="/dashboard/admin/evaluation-requests">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
        </Card>
        
        <Tabs defaultValue="pending">
          <TabsList className="mb-4 grid grid-cols-1 sm:grid-cols-2 w-full sm:w-auto">
              <TabsTrigger value="pending">Pending Therapist Applications</TabsTrigger>
              <TabsTrigger value="approved">Approved Therapists</TabsTrigger>
          </TabsList>
          <TabsContent value="pending">
              <Card>
                  <CardHeader>
                      <CardTitle>Pending Therapist Applications</CardTitle>
                  </CardHeader>
                  <CardContent>
                      <PendingApprovals />
                  </CardContent>
              </Card>
          </TabsContent>
          <TabsContent value="approved">
              <Card>
                  <CardHeader>
                      <CardTitle>Approved Therapists</CardTitle>
                  </CardHeader>
                  <CardContent>
                      <ApprovedTherapists />
                  </CardContent>
              </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
