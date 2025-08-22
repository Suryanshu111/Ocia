
"use client";

import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { useRole } from "@/hooks/use-role";
import { Users, LayoutDashboard, User, BriefcaseMedical, Newspaper } from "lucide-react";
import AllTherapists from "@/components/dashboard/admin/AllTherapists";
import AllPatients from "@/components/dashboard/admin/AllPatients";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AdminRouteGuard from "@/components/auth/AdminRouteGuard";

const sidebarNavItems = [
  { title: "Dashboard", href: "/dashboard/admin", icon: LayoutDashboard },
  { title: "User Management", href: "/dashboard/admin/user-management", icon: Users },
  { title: "Blog Management", href: "/dashboard/admin/blog-management", icon: Newspaper },
];

function UserManagementContent() {
  const { user } = useRole();
  const adminName = user?.displayName || "Admin User";

  return (
    <DashboardLayout
      sidebarNavItems={sidebarNavItems}
      userName={adminName}
      userRole="Admin"
    >
        <h1 className="text-3xl font-bold mb-8">User Management</h1>
        <Tabs defaultValue="therapists">
            <TabsList className="mb-4 grid grid-cols-1 sm:grid-cols-2 w-full sm:w-auto">
                <TabsTrigger value="therapists">
                    <BriefcaseMedical className="mr-2 h-4 w-4" />
                    Therapists
                </TabsTrigger>
                <TabsTrigger value="patients">
                    <User className="mr-2 h-4 w-4" />
                    Patients
                </TabsTrigger>
            </TabsList>
            <TabsContent value="therapists">
                <Card>
                    <CardHeader>
                        <CardTitle>All Therapists</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <AllTherapists />
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="patients">
                <Card>
                    <CardHeader>
                        <CardTitle>All Patients</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <AllPatients />
                    </CardContent>
                </Card>
            </TabsContent>
        </Tabs>
    </DashboardLayout>
  );
}

export default function UserManagementPage() {
    return (
        <AdminRouteGuard>
            <UserManagementContent />
        </AdminRouteGuard>
    )
}
