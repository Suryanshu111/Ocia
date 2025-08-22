
import AdminRouteGuard from "@/components/auth/AdminRouteGuard";
import EvaluationRequests from "@/components/dashboard/admin/EvaluationRequests";

export default function EvaluationRequestsPage() {
  return (
    <AdminRouteGuard>
      <EvaluationRequests />
    </AdminRouteGuard>
  );
}
