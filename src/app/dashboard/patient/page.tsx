
import PatientDashboard from "@/components/dashboard/patient/PatientDashboard";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function PatientDashboardPage() {
  return (
    <ProtectedRoute>
      <PatientDashboard />
    </ProtectedRoute>
  );
}
