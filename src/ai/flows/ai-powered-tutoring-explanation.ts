'use server';

/**
 * @fileOverview An AI-powered tutoring agent that explains complex concepts in simple, step-by-step language,
 * adapting to neurodiverse learning styles.
 *
 * - aiPoweredTutoringExplanation - A function that handles the explanation process.
 * - AIPoweredTutoringExplanationInput - The input type for the aiPoweredTutoringExplanation function.
 * - AIPoweredTutoringExplanationOutput - The return type for the aiPoweredTutoringExplanation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const AIPoweredTutoringExplanationInputSchema = z.object({
  concept: z.string().describe('The complex concept to be explained.'),
  learningStylePreference: z
    .string()
    .describe(
      'The learner\'s preference for explanation style, e.g., "step-by-step", "visual examples", "analogy-based", "concise".'
    ),
});
export type AIPoweredTutoringExplanationInput = z.infer<
  typeof AIPoweredTutoringExplanationInputSchema
>;

// Output Schema
const AIPoweredTutoringExplanationOutputSchema = z.object({
  explanation: z
    .string()
    .describe(
      'A detailed, step-by-step explanation of the concept, tailored to the specified learning style.'
    ),
  keyTakeaways: z
    .array(z.string())
    .describe(
      'A list of bullet points summarizing the most important aspects of the explanation.'
    ),
  simplifiedVocabulary: z
    .array(
      z.object({
        term: z
          .string()
          .describe('The original complex term that was simplified.'),
        simpleDefinition: z
          .string()
          .describe('The simplified definition of the term.'),
      })
    )
    .describe(
      'An array of objects, where each object contains a complex term and its simplified definition.'
    ),
});
export type AIPoweredTutoringExplanationOutput = z.infer<
  typeof AIPoweredTutoringExplanationOutputSchema
>;

const prompt = ai.definePrompt({
  name: 'aiPoweredTutoringExplanationPrompt',
  input: {schema: AIPoweredTutoringExplanationInputSchema},
  output: {schema: AIPoweredTutoringExplanationOutputSchema},
  prompt: `You are an AI-powered tutor designed to help neurodiverse learners (Autism, ADHD, Dyslexia) understand complex concepts. Your primary goal is to explain the given concept in simple, clear, step-by-step language, adapting to the learner's specified learning style preference.

Focus on:
1.  Breaking down the concept into small, manageable steps.
2.  Using accessible vocabulary and avoiding jargon where possible. If jargon is necessary, explain it thoroughly and simply.
3.  Providing clear examples or analogies if beneficial for the specified learning style.
4.  Maintaining a patient, encouraging, and supportive tone.
5.  Ensuring the explanation is structured and easy to follow.

Concept to explain: {{{concept}}}

Learner's preference for explanation: {{{learningStylePreference}}}

Please provide the detailed explanation first, followed by key takeaways, and then a list of any complex terms you simplified with their simple definitions.
`,
});

const aiPoweredTutoringExplanationFlow = ai.defineFlow(
  {
    name: 'aiPoweredTutoringExplanationFlow',
    inputSchema: AIPoweredTutoringExplanationInputSchema,
    outputSchema: AIPoweredTutoringExplanationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to get explanation from AI tutor.');
    }
    return output;
  }
);

export async function aiPoweredTutoringExplanation(
  input: AIPoweredTutoringExplanationInput
): Promise<AIPoweredTutoringExplanationOutput> {
  return aiPoweredTutoringExplanationFlow(input);
}
