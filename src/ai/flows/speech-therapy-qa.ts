'use server';

/**
 * @fileOverview A speech therapy Q&A AI agent.
 *
 * - speechTherapyQA - A function that answers question about speech therapy.
 * - SpeechTherapyQAInput - The input type for the speechTherapyQA function.
 * - SpeechTherapyQAOutput - The return type for the speechTherapyQA function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SpeechTherapyQAInputSchema = z.object({
  query: z.string().describe('The question about speech therapy.'),
});
export type SpeechTherapyQAInput = z.infer<typeof SpeechTherapyQAInputSchema>;

const SpeechTherapyQAOutputSchema = z.object({
  answer: z.string().describe('The answer to the question about speech therapy.'),
});
export type SpeechTherapyQAOutput = z.infer<typeof SpeechTherapyQAOutputSchema>;

export async function speechTherapyQA(input: SpeechTherapyQAInput): Promise<SpeechTherapyQAOutput> {
  return speechTherapyQAFlow(input);
}

const prompt = ai.definePrompt({
  name: 'speechTherapyQAPrompt',
  input: {schema: SpeechTherapyQAInputSchema},
  output: {schema: SpeechTherapyQAOutputSchema},
  prompt: `You are a helpful AI assistant providing information about speech therapy.

  Answer the following question:
  {{query}}`,
});

const speechTherapyQAFlow = ai.defineFlow(
  {
    name: 'speechTherapyQAFlow',
    inputSchema: SpeechTherapyQAInputSchema,
    outputSchema: SpeechTherapyQAOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
