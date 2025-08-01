'use server';

/**
 * @fileOverview This file defines a Genkit flow for retrieving relevant context from chat history.
 *
 * retrieveContextFromHistory - A function that retrieves relevant context from the chat history.
 * RetrieveContextFromHistoryInput - The input type for the retrieveContextFromHistory function.
 * RetrieveContextFromHistoryOutput - The return type for the retrieveContextFromHistory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RetrieveContextFromHistoryInputSchema = z.object({
  chatHistory: z.string().describe('The complete chat history as a single string.'),
});
export type RetrieveContextFromHistoryInput = z.infer<typeof RetrieveContextFromHistoryInputSchema>;

const RetrieveContextFromHistoryOutputSchema = z.object({
  relevantLink: z.string().describe('A relevant link based on the chat history.'),
});
export type RetrieveContextFromHistoryOutput = z.infer<typeof RetrieveContextFromHistoryOutputSchema>;

export async function retrieveContextFromHistory(input: RetrieveContextFromHistoryInput): Promise<RetrieveContextFromHistoryOutput> {
  return retrieveContextFromHistoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'retrieveContextFromHistoryPrompt',
  input: {schema: RetrieveContextFromHistoryInputSchema},
  output: {schema: RetrieveContextFromHistoryOutputSchema},
  prompt: `Given the following chat history, provide a relevant link that could help the user:

Chat History: {{{chatHistory}}}

Relevant Link: `,
});

const retrieveContextFromHistoryFlow = ai.defineFlow(
  {
    name: 'retrieveContextFromHistoryFlow',
    inputSchema: RetrieveContextFromHistoryInputSchema,
    outputSchema: RetrieveContextFromHistoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
