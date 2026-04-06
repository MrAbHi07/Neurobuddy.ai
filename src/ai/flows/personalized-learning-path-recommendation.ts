'use server';
/**
 * @fileOverview A Genkit flow for generating personalized learning path recommendations.
 *
 * - generatePersonalizedLearningPath - A function that generates tailored learning recommendations.
 * - PersonalizedLearningPathInput - The input type for the generatePersonalizedLearningPath function.
 * - PersonalizedLearningPathOutput - The return type for the generatePersonalizedLearningPath function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PersonalizedLearningPathInputSchema = z.object({
  cognitiveProfile: z
    .string()
    .describe(
      "A detailed description of the learner's cognitive profile, including strengths, weaknesses, and neurodiversity (e.g., 'diagnosed with ADHD, struggles with sustained attention, excels in visual learning')."
    ),
  learningPreferences: z
    .string()
    .describe(
      "A detailed description of the learner's preferred learning styles, interests, and educational goals (e.g., 'prefers hands-on activities, interested in science and art, wants to improve math skills')."
    ),
});
export type PersonalizedLearningPathInput = z.infer<
  typeof PersonalizedLearningPathInputSchema
>;

const PersonalizedLearningPathOutputSchema = z.object({
  learningPath: z
    .array(
      z.object({
        topic: z.string().describe('The subject or topic for this part of the learning path.'),
        description: z
          .string()
          .describe('A brief explanation of why this topic is recommended and its learning objectives.'),
        activities: z
          .array(z.string())
          .describe('A list of specific, actionable learning activities or resources for this topic.'),
      })
    )
    .describe('An array of recommended learning topics, with descriptions and suggested activities, forming a personalized learning journey.'),
});
export type PersonalizedLearningPathOutput = z.infer<
  typeof PersonalizedLearningPathOutputSchema
>;

export async function generatePersonalizedLearningPath(
  input: PersonalizedLearningPathInput
): Promise<PersonalizedLearningPathOutput> {
  return personalizedLearningPathFlow(input);
}

const personalizedLearningPathPrompt = ai.definePrompt({
  name: 'personalizedLearningPathPrompt',
  input: { schema: PersonalizedLearningPathInputSchema },
  output: { schema: PersonalizedLearningPathOutputSchema },
  prompt: `You are an expert educational AI specialized in creating adaptive and tailored learning paths for neurodiverse learners, such as those with Autism, ADHD, or Dyslexia. Your goal is to provide a personalized and effective educational journey.

Based on the following learner's cognitive profile and learning preferences, generate a structured learning path. Each entry in the learning path should include a 'topic', a 'description' explaining the recommendation and objectives, and a list of 'activities' for practical engagement.

Prioritize clear, simple language and a step-by-step approach in your recommendations, keeping accessibility and engagement for neurodiverse learners in mind.

Cognitive Profile: {{{cognitiveProfile}}}
Learning Preferences: {{{learningPreferences}}}`,
});

const personalizedLearningPathFlow = ai.defineFlow(
  {
    name: 'personalizedLearningPathFlow',
    inputSchema: PersonalizedLearningPathInputSchema,
    outputSchema: PersonalizedLearningPathOutputSchema,
  },
  async (input) => {
    const { output } = await personalizedLearningPathPrompt(input);
    if (!output) {
      throw new Error('Failed to generate personalized learning path.');
    }
    return output;
  }
);
