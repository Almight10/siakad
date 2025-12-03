import { grades } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function GradesPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Gradebook</h1>
                <p className="text-muted-foreground">View your grades for completed courses.</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Your Grades</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Course</TableHead>
                                <TableHead>Instructor</TableHead>
                                <TableHead className="text-right">Grade</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {grades.map((g, index) => (
                                <TableRow key={index}>
                                    <TableCell className="font-medium">{g.courseName}</TableCell>
                                    <TableCell>{g.instructor}</TableCell>
                                    <TableCell className="text-right font-bold">{g.grade}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
