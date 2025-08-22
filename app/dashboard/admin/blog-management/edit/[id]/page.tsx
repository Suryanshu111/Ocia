

"use client";

import { useParams } from 'next/navigation';
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { useRole } from "@/hooks/use-role";
import { Users, LayoutDashboard, Newspaper } from "lucide-react";
import AdminRouteGuard from "@/components/auth/AdminRouteGuard";
import EditPostForm from '@/components/dashboard/admin/EditPostForm';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

const sidebarNavItems = [
  { title: "Dashboard", href: "/dashboard/admin", icon: LayoutDashboard },
  { title: "User Management", href: "/dashboard/admin/user-management", icon: Users },
  { title: "Blog Management", href: "/dashboard/admin/blog-management", icon: Newspaper },
];

function EditPostContent() {
  const { user } = useRole();
  const adminName = user?.displayName || "Admin User";
  const params = useParams();
  const postId = params.id as string;

  return (
    <DashboardLayout
      sidebarNavItems={sidebarNavItems}
      userName={adminName}
      userRole="Admin"
    >
        <div className="mb-4">
             <Button asChild variant="outline">
                <Link href="/dashboard/admin/blog-management">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Blog Management
                </Link>
            </Button>
        </div>
        <Card>
            <CardHeader>
                <CardTitle>Edit Blog Post</CardTitle>
            </CardHeader>
            <CardContent>
                <EditPostForm postId={postId} />
            </CardContent>
        </Card>
    </DashboardLayout>
  );
}

export default function EditPostPage() {
    return (
        <AdminRouteGuard>
            <EditPostContent />
        </AdminRouteGuard>
    )
}
