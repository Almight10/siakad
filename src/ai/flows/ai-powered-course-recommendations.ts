// use server'

/**
 * @fileOverview AI-powered course recommendations flow.
 *
 * This flow recommends courses to students based on their academic history and interests.
 * It uses a tool to fetch the student's academic history and interests, then uses a prompt
 * to generate course recommendations.
 *
 * - getCourseRecommendations - A function that handles the course recommendation process.
 * - CourseRecommendationsInput - The input type for the getCourseRecommendations function.
 * - CourseRecommendationsOutput - The return type for the getCourseRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CourseRecommendationsInputSchema = z.object({
  studentId: z.string().describe('The ID of the student.'),
});
export type CourseRecommendationsInput = z.infer<typeof CourseRecommendationsInputSchema>;

const CourseRecommendationsOutputSchema = z.object({
  courseRecommendations: z.array(
    z.object({
      courseName: z.string().describe('The name of the recommended course.'),
      courseDescription: z.string().describe('A brief description of the course.'),
      relevanceScore: z
        .number()
        .min(0)
        .max(1)
        .describe('A score indicating the relevance of the course to the student.'),
    })
  ).describe('A list of course recommendations for the student.'),
});
export type CourseRecommendationsOutput = z.infer<typeof CourseRecommendationsOutputSchema>;

async function getCourseRecommendations(input: CourseRecommendationsInput): Promise<CourseRecommendationsOutput> {
  return courseRecommendationsFlow(input);
}

const getStudentData = ai.defineTool(
  {
    name: 'getStudentData',
    description: 'Retrieves the academic history and interests of a student.',
    inputSchema: z.object({
      studentId: z.string().describe('The ID of the student.'),
    }),
    outputSchema: z.object({
      academicHistory: z.string().describe('The academic history of the student.'),
      interests: z.string().describe('The interests of the student.'),
    }),
  },
  async input => {
    // TODO: Implement the logic to fetch student data from a database or external source
    // This is a placeholder implementation. Replace with actual data retrieval logic.
    return {
      academicHistory: `Placeholder academic history for student ${input.studentId}.`,
      interests: `Placeholder interests for student ${input.studentId}.`,
    };
  }
);

const courseRecommendationsPrompt = ai.definePrompt({
  name: 'courseRecommendationsPrompt',
  tools: [getStudentData],
  input: {schema: CourseRecommendationsInputSchema},
  output: {schema: CourseRecommendationsOutputSchema},
  prompt: `You are a course recommendation system. You will receive a student ID and
  you will recommend courses to the student based on their academic history and interests.
  Use the getStudentData tool to get the student's academic history and interests.

  Student ID: {{{studentId}}}

  Instructions: Provide three course recommendations based on the student's
  academic history and stated interests. Each recommendation should include the course name,
  course description and a relevance score, which represents how well the course aligns
  with the student's background and interests. The relevance score should be between 0 and 1.
  Do not repeat courses, and provide varied options.
  `,
});

const courseRecommendationsFlow = ai.defineFlow(
  {
    name: 'courseRecommendationsFlow',
    inputSchema: CourseRecommendationsInputSchema,
    outputSchema: CourseRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await courseRecommendationsPrompt(input);
    return output!;
  }
);

export {
    getCourseRecommendations,
};

export type {
    CourseRecommendationsInput,
    CourseRecommendationsOutput
};