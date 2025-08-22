import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Upload } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const dummyHomework = [
    { id: '1', title: 'Articulation Practice Sheet', date: '2024-07-29', file: 'worksheet.pdf' },
    { id: '2', title: 'Breathing Exercises Video', date: '2024-07-22', file: 'breathing.mp4' },
]

export default function Homework() {
  return (
    <div className="space-y-8">
        <Card>
            <CardHeader>
                <CardTitle>Upload Homework</CardTitle>
                <CardDescription>Upload your completed assignments for your therapist to review.</CardDescription>
            </CardHeader>
            <CardContent>
                 <div className="flex gap-2 mt-2 max-w-md">
                    <Input type="file" />
                    <Button>
                        <Upload className="mr-2 h-4 w-4" />
                        Upload
                    </Button>
                </div>
            </CardContent>
        </Card>

      <Card>
        <CardHeader>
            <CardTitle>Assigned Homework</CardTitle>
            <CardDescription>Here are the resources and tasks assigned by your therapist.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Assigned</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {dummyHomework.map(item => (
                         <TableRow key={item.id}>
                            <TableCell className="font-medium">{item.title}</TableCell>
                            <TableCell>{item.date}</TableCell>
                            <TableCell className="text-right">
                                <Button variant="ghost" size="sm">
                                    <Download className="mr-2 h-4 w-4" />
                                    Download
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                    {dummyHomework.length === 0 && (
                        <TableRow>
                            <TableCell colSpan={3} className="text-center h-24">No homework assigned.</TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
    </div>
  );
}
