'use server';

import { getCourseRecommendations, type CourseRecommendationsInput } from '@/ai/flows/ai-powered-course-recommendations';
import { z } from 'zod';
import { ai } from '@/ai/genkit';
import { configureGenkit } from '@genkit-ai/next/configure';

configureGenkit({
  plugins: [
    ...ai.plugins,
  ],
  flowStateStore: 'firebase',
  traceStore: 'firebase',
  cache: {
    store: 'firebase'
  },
});

const resultSchema = z.object({
  courseRecommendations: z.array(z.object({
    courseName: z.string(),
    courseDescription: z.string(),
    relevanceScore: z.number(),
  })),
});

export async function generateRecommendationsAction(
  prevState: any,
  formData: FormData
) {
  const studentId = formData.get('studentId');

  if (!studentId || typeof studentId !== 'string') {
    return { error: 'A valid Student ID is required.' };
  }

  try {
    const input: CourseRecommendationsInput = { studentId };
    const recommendations = await getCourseRecommendations(input);
    
    const parsedResult = resultSchema.safeParse(recommendations);
    if (!parsedResult.success) {
      console.error('AI output validation error:', parsedResult.error);
      return { error: 'Failed to get valid recommendations from AI.' };
    }
    
    return { data: parsedResult.data.courseRecommendations };
  } catch (e: any) {
    console.error(e);
    return { error: 'An unexpected error occurred. Please try again.' };
  }
}
