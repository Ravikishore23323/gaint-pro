"use server";

import { maintainChatHistory } from '@/ai/flows/maintain-chat-history';
import { retrieveContextFromHistory } from '@/ai/flows/retrieve-context-from-history';

export async function getAiResponse(history: string[], userInput: string): Promise<{
    updatedHistory: string[];
    relevantLink: string | null;
    error: string | null;
}> {
    try {
        const { updatedChatHistory } = await maintainChatHistory({
            userInput: `user: ${userInput}`,
            chatHistory: history,
        });

        const { relevantLink } = await retrieveContextFromHistory({
            chatHistory: updatedChatHistory.join('\n'),
        });
        
        const assistantResponse = `assistant: I've found a relevant link based on our conversation: ${relevantLink}`;
        const finalHistory = [...updatedChatHistory, assistantResponse];

        return {
            updatedHistory: finalHistory,
            relevantLink,
            error: null,
        };
    } catch (error) {
        console.error("Error in getAiResponse:", error);
        return {
            updatedHistory: [...history, `user: ${userInput}`],
            relevantLink: null,
            error: 'Sorry, I encountered an error while processing your request.',
        };
    }
}
