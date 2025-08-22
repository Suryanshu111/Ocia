
"use client";

import { useState } from 'react';
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { useRole } from "@/hooks/use-role";
import { Users, LayoutDashboard, Newspaper } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AdminRouteGuard from "@/components/auth/AdminRouteGuard";
import AddPostForm from '@/components/dashboard/admin/AddPostForm';
import AllPosts from '@/components/dashboard/admin/AllPosts';

const sidebarNavItems = [
  { title: "Dashboard", href: "/dashboard/admin", icon: LayoutDashboard },
  { title: "User Management", href: "/dashboard/admin/user-management", icon: Users },
  { title: "Blog Management", href: "/dashboard/admin/blog-management", icon: Newspaper },
];

function BlogManagementContent() {
  const { user } = useRole();
  const adminName = user?.displayName || "Admin User";
  const [activeTab, setActiveTab] = useState("all-posts");

  const handlePostAdded = () => {
    setActiveTab("all-posts");
  };

  return (
    <DashboardLayout
      sidebarNavItems={sidebarNavItems}
      userName={adminName}
      userRole="Admin"
    >
        <h1 className="text-3xl font-bold mb-8">Blog Management</h1>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-4 grid grid-cols-1 sm:grid-cols-2 w-full sm:w-auto">
                <TabsTrigger value="all-posts">All Posts</TabsTrigger>
                <TabsTrigger value="add-post">Add New Post</TabsTrigger>
            </TabsList>
            <TabsContent value="all-posts">
                <Card>
                    <CardHeader>
                        <CardTitle>Existing Blog Posts</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <AllPosts />
                    </CardContent>
                </Card>
            </TabsContent>
             <TabsContent value="add-post">
                <Card>
                    <CardHeader>
                        <CardTitle>Create a New Blog Post</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <AddPostForm onPostAdded={handlePostAdded} />
                    </CardContent>
                </Card>
            </TabsContent>
        </Tabs>
    </DashboardLayout>
  );
}

export default function BlogManagementPage() {
    return (
        <AdminRouteGuard>
            <BlogManagementContent />
        </AdminRouteGuard>
    )
}
