'use client';

import { courses, type Course } from "@/lib/data";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { User, Calendar, Clock } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

function CourseCard({ course, onEnroll, isEnrolled }: { course: Course, onEnroll: (course: Course) => void, isEnrolled: boolean }) {
    const image = PlaceHolderImages.find(p => p.id === course.image);

    return (
        <Card className="flex flex-col overflow-hidden transition-transform hover:scale-[1.02] hover:shadow-xl">
            <CardHeader className="p-0">
                {image && (
                    <div className="aspect-[3/2] w-full relative">
                        <Image
                            src={image.imageUrl}
                            alt={image.description}
                            fill
                            className="object-cover"
                            data-ai-hint={image.imageHint}
                        />
                    </div>
                )}
            </CardHeader>
            <CardContent className="p-4 flex-grow">
                <CardTitle className="text-lg mb-2">{course.name}</CardTitle>
                <CardDescription>{course.description}</CardDescription>
            </CardContent>
            <CardFooter className="flex flex-col items-start gap-4 p-4 bg-muted/50">
                <div className="text-sm text-muted-foreground space-y-2">
                    <div className="flex items-center gap-2"><User className="w-4 h-4"/><span>{course.instructor}</span></div>
                    <div className="flex items-center gap-2"><Calendar className="w-4 h-4"/><span>{course.schedule.split(' ')[0]}</span></div>
                        <div className="flex items-center gap-2"><Clock className="w-4 h-4"/><span>{course.schedule.split(' ')[1]}</span></div>
                </div>
                <Button className="w-full" onClick={() => onEnroll(course)} disabled={isEnrolled}>
                    {isEnrolled ? 'Enrolled' : 'Enroll'}
                </Button>
            </CardFooter>
        </Card>
    );
}

export default function CoursesPage() {
    const { toast } = useToast();
    const [enrolledIds, setEnrolledIds] = useState(['CS101', 'WD303']);
    
    const handleEnroll = (course: Course) => {
        setEnrolledIds(prev => [...prev, course.id]);
        toast({
            title: "Successfully Enrolled",
            description: `You have enrolled in ${course.name}.`,
        });
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Course Catalog</h1>
                <p className="text-muted-foreground">Browse and enroll in available courses.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map(course => (
                    <CourseCard 
                        key={course.id} 
                        course={course}
                        onEnroll={handleEnroll}
                        isEnrolled={enrolledIds.includes(course.id)} 
                    />
                ))}
            </div>
        </div>
    )
}
