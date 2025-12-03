'use client';

import { enrollments, type Course } from "@/lib/data";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export default function EnrollmentsPage() {
    const [currentEnrollments, setCurrentEnrollments] = useState(enrollments);
    const { toast } = useToast();

    const handleUnenroll = (courseToUnenroll: Course) => {
        setCurrentEnrollments(prev => prev.filter(c => c.id !== courseToUnenroll.id));
        toast({
            title: "Unenrolled",
            description: `You have been unenrolled from ${courseToUnenroll.name}.`,
            variant: 'destructive',
        });
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">My Enrollments</h1>
                <p className="text-muted-foreground">Manage your currently enrolled courses.</p>
            </div>

            {currentEnrollments.length > 0 ? (
                <div className="space-y-4">
                    {currentEnrollments.map(course => (
                        <Card key={course.id} className="flex flex-col sm:flex-row items-center justify-between p-4">
                            <div className="flex-grow mb-4 sm:mb-0">
                                <CardTitle className="text-lg">{course.name}</CardTitle>
                                <CardDescription>{course.instructor}</CardDescription>
                            </div>
                            <Button variant="destructive" onClick={() => handleUnenroll(course)}>Unenroll</Button>
                        </Card>
                    ))}
                </div>
            ) : (
                <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>No Courses Enrolled</AlertTitle>
                    <AlertDescription>
                        You are not currently enrolled in any courses. Visit the Course Catalog to enroll.
                    </AlertDescription>
                </Alert>
            )}
        </div>
    )
}
