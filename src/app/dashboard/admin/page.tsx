
import AdminDashboard from "@/components/dashboard/admin/AdminDashboard";
import AdminRouteGuard from "@/components/auth/AdminRouteGuard";

export default function AdminDashboardPage() {
  return (
    <AdminRouteGuard>
      <AdminDashboard />
    </AdminRouteGuard>
  );
}
