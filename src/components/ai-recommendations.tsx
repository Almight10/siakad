'use client';

import { useActionState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { generateRecommendationsAction } from '@/app/actions';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Terminal } from 'lucide-react';
import { Progress } from './ui/progress';
import { Skeleton } from './ui/skeleton';
import { useToast } from '@/hooks/use-toast';

type Recommendation = {
    courseName: string;
    courseDescription: string;
    relevanceScore: number;
}

const initialState: {
    data?: Recommendation[];
    error?: string;
} = {};

export function AiRecommendations() {
  const [state, formAction, isPending] = useActionState(generateRecommendationsAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state?.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.error,
      });
    }
  }, [state, toast]);

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>AI-Powered Course Recommendations</CardTitle>
        <CardDescription>
          Enter a Student ID to get personalized course suggestions based on an academic profile.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form ref={formRef} action={formAction} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="studentId">Student ID</Label>
            <div className="flex gap-2">
              <Input
                id="studentId"
                name="studentId"
                placeholder="e.g., 12345"
                defaultValue="12345"
                required
              />
              <Button type="submit" disabled={isPending}>
                {isPending ? 'Generating...' : 'Get Recommendations'}
              </Button>
            </div>
          </div>
        </form>

        <div className="mt-6 space-y-4">
          {isPending && (
            <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                    <div key={i} className="p-4 border rounded-lg space-y-3">
                        <Skeleton className="h-5 w-1/2" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-2 w-full mt-2" />
                    </div>
                ))}
            </div>
          )}

          {state?.data && state.data.length > 0 && (
            <div className='space-y-4'>
                 <h3 className="text-lg font-semibold">Your Recommendations</h3>
                {state.data.map((rec, index) => (
                    <div key={index} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                        <div className="flex justify-between items-start mb-2">
                            <h4 className="font-semibold text-primary">{rec.courseName}</h4>
                            <div className="text-sm font-medium text-right w-24">
                                <p>Relevance</p>
                                <p className="font-bold text-lg">{Math.round(rec.relevanceScore * 100)}%</p>
                            </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{rec.courseDescription}</p>
                        <Progress value={rec.relevanceScore * 100} className="h-2" />
                    </div>
                ))}
            </div>
          )}

          {(!state?.data || state.data.length === 0) && !isPending && (
             <Alert>
                <Terminal className="h-4 w-4" />
                <AlertTitle>Ready to Assist!</AlertTitle>
                <AlertDescription>
                    Your personalized course recommendations will appear here.
                </AlertDescription>
            </Alert>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
