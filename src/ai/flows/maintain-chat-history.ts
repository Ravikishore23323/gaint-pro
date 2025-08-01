'use server';

/**
 * @fileOverview This file defines a Genkit flow for maintaining chat history.
 *
 * - maintainChatHistory - A function that maintains the chat history.
 * - MaintainChatHistoryInput - The input type for the maintainChatHistory function.
 * - MaintainChatHistoryOutput - The return type for the maintainChatHistory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MaintainChatHistoryInputSchema = z.object({
  userInput: z.string().describe('The latest user input to the chatbot.'),
  chatHistory: z.array(z.string()).describe('The existing chat history as an array of strings.'),
});
export type MaintainChatHistoryInput = z.infer<typeof MaintainChatHistoryInputSchema>;

const MaintainChatHistoryOutputSchema = z.object({
  updatedChatHistory: z.array(z.string()).describe('The updated chat history including the latest user input.'),
});
export type MaintainChatHistoryOutput = z.infer<typeof MaintainChatHistoryOutputSchema>;

export async function maintainChatHistory(input: MaintainChatHistoryInput): Promise<MaintainChatHistoryOutput> {
  return maintainChatHistoryFlow(input);
}

const maintainChatHistoryFlow = ai.defineFlow(
  {
    name: 'maintainChatHistoryFlow',
    inputSchema: MaintainChatHistoryInputSchema,
    outputSchema: MaintainChatHistoryOutputSchema,
  },
  async input => {
    const updatedChatHistory = [...input.chatHistory, input.userInput];
    return { updatedChatHistory };
  }
);
