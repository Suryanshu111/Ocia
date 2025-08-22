
"use client";

import { useEffect, useState } from "react";
import { collection, query, onSnapshot, DocumentData, doc, updateDoc, deleteDoc, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Trash2, CheckSquare } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import DashboardLayout from "../DashboardLayout";
import { LayoutDashboard, Users, Newspaper, FileQuestion } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

interface Evaluation extends DocumentData {
    id: string; // Firestore document ID
    fullName: string;
    email: string;
    countryCode: string;
    phone: string;
    age: string;
    concern: string;
    problemDescription: string;
    status: 'new' | 'contacted';
    submittedAt: {
        seconds: number;
        nanoseconds: number;
    } | null;
}

export default function EvaluationRequests() {
  const { toast } = useToast();
  const [evaluations, setEvaluations] = useState<Evaluation[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>({});
  const { user } = useAuth();
  const adminName = user?.displayName || "Admin User";
  
  const newRequestsCount = evaluations.filter(e => e.status === 'new').length;

  const sidebarNavItems = [
    { title: "Dashboard", href: "/dashboard/admin", icon: LayoutDashboard },
    { title: "Evaluation Requests", href: "/dashboard/admin/evaluation-requests", icon: FileQuestion, badge: newRequestsCount > 0 ? newRequestsCount : undefined },
    { title: "User Management", href: "/dashboard/admin/user-management", icon: Users },
    { title: "Blog Management", href: "/dashboard/admin/blog-management", icon: Newspaper },
  ];

  useEffect(() => {
    const q = query(collection(db, "evaluations"), orderBy("submittedAt", "desc"));
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const fetchedEvaluations: Evaluation[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        fetchedEvaluations.push({
            id: doc.id,
            fullName: data.fullName || "N/A",
            email: data.email,
            countryCode: data.countryCode,
            phone: data.phone,
            age: data.age,
            concern: data.concern,
            problemDescription: data.problemDescription || "N/A",
            status: data.status,
            submittedAt: data.submittedAt,
        });
      });
      setEvaluations(fetchedEvaluations);
      setLoading(false);
    }, (error) => {
        console.error("Error fetching evaluations: ", error);
        toast({
            variant: "destructive",
            title: "Fetch Error",
            description: "Could not fetch evaluation requests."
        });
        setLoading(false);
    });

    return () => unsubscribe();
  }, [toast]);

  const handleUpdateStatus = async (id: string) => {
    setLoadingStates(prev => ({...prev, [id]: true}));
    try {
        const evalRef = doc(db, "evaluations", id);
        await updateDoc(evalRef, { status: "contacted" });
        toast({
            title: "Marked as Contacted",
            description: "The request status has been updated.",
        });
    } catch (error) {
        console.error("Error updating status: ", error);
        toast({
            variant: "destructive",
            title: "Update Failed",
            description: "Could not update the request's status.",
        })
    } finally {
        setLoadingStates(prev => ({...prev, [id]: false}));
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this request?")) {
      return;
    }
    setLoadingStates(prev => ({...prev, [id]: true}));
    try {
      await deleteDoc(doc(db, "evaluations", id));
      toast({
        title: "Request Deleted",
        description: "The evaluation request has been removed.",
      });
    } catch (error) {
      console.error("Error deleting request:", error);
      toast({
        variant: "destructive",
        title: "Deletion Failed",
        description: "Could not delete the request.",
      });
    } finally {
        setLoadingStates(prev => ({...prev, [id]: false}));
    }
  };

  const getBadgeVariant = (status: 'new' | 'contacted') => {
      return status === 'new' ? 'default' : 'secondary';
  }

  const formatPhoneNumber = (countryCode: string, phone: string) => {
    if (!countryCode || !phone) return 'N/A';
    const code = countryCode === '+1-CAN' ? '+1' : countryCode;
    return `${code} ${phone}`;
  }

  const renderContent = () => {
    if (loading) {
      return <div className="flex justify-center items-center p-8"><Loader2 className="h-8 w-8 animate-spin" /></div>;
    }
    if (evaluations.length === 0) {
      return (
        <div className="text-center text-muted-foreground h-24 flex items-center justify-center">
            No evaluation requests found.
        </div>
      );
    }
    return (
      <>
        {/* Desktop Table View */}
        <div className="hidden lg:block">
            <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email & Phone</TableHead>
                    <TableHead>Concern</TableHead>
                    <TableHead>Problem Details</TableHead>
                    <TableHead>Submitted</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {evaluations.map((item) => (
                    <TableRow key={item.id}>
                        <TableCell className="font-medium">{item.fullName} (Age: {item.age})</TableCell>
                        <TableCell>
                          <div>{item.email}</div>
                          <div className="text-muted-foreground">{formatPhoneNumber(item.countryCode, item.phone)}</div>
                        </TableCell>
                        <TableCell>{item.concern}</TableCell>
                        <TableCell className="max-w-xs truncate" title={item.problemDescription}>{item.problemDescription}</TableCell>
                        <TableCell>
                            {item.submittedAt ? format(new Date(item.submittedAt.seconds * 1000), "MMM d, yyyy") : 'N/A'}
                        </TableCell>
                        <TableCell>
                            <Badge variant={getBadgeVariant(item.status)}>{item.status}</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                            {item.status === 'new' && (
                                <Button variant="ghost" size="icon" onClick={() => handleUpdateStatus(item.id)} disabled={loadingStates[item.id]}>
                                    <CheckSquare className="h-4 w-4 text-green-500" />
                                    <span className="sr-only">Mark as Contacted</span>
                                </Button>
                            )}
                            <Button variant="ghost" size="icon" onClick={() => handleDelete(item.id)} disabled={loadingStates[item.id]}>
                                <Trash2 className="h-4 w-4 text-destructive" />
                                <span className="sr-only">Delete</span>
                            </Button>
                        </TableCell>
                    </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
        {/* Mobile Card View */}
        <div className="lg:hidden space-y-4">
          {evaluations.map(item => (
            <Card key={item.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>{item.fullName} (Age: {item.age})</CardTitle>
                    <CardDescription>{item.email}</CardDescription>
                    <CardDescription>{formatPhoneNumber(item.countryCode, item.phone)}</CardDescription>
                  </div>
                  <Badge variant={getBadgeVariant(item.status)}>{item.status}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <p><span className="font-semibold">Concern: </span>{item.concern}</p>
                <p><span className="font-semibold">Details: </span>{item.problemDescription || 'N/A'}</p>
                <p className="text-xs text-muted-foreground pt-2">Submitted: {item.submittedAt ? format(new Date(item.submittedAt.seconds * 1000), "PPP") : 'N/A'}</p>
              </CardContent>
              <CardFooter className="flex justify-end gap-2">
                 {item.status === 'new' && (
                    <Button variant="outline" size="sm" onClick={() => handleUpdateStatus(item.id)} disabled={loadingStates[item.id]}>
                        <CheckSquare className="mr-2 h-4 w-4 text-green-500" />
                        Mark as Contacted
                    </Button>
                )}
                <Button variant="destructive" size="sm" onClick={() => handleDelete(item.id)} disabled={loadingStates[item.id]}>
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </>
    )
  }

  return (
    <DashboardLayout
        sidebarNavItems={sidebarNavItems}
        userName={adminName}
        userRole="Admin"
    >
        <Card>
            <CardHeader>
                <CardTitle>Evaluation Requests</CardTitle>
                <CardDescription>Review and manage free evaluation requests from potential clients.</CardDescription>
            </CardHeader>
            <CardContent>
                {renderContent()}
            </CardContent>
        </Card>
    </DashboardLayout>
  );
}
