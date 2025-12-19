'use server';

/**
 * @fileOverview A Genkit flow for the AI Voice Farming Assistant.
 *
 * This flow takes a user's spoken query about farming and returns a helpful,
 * concise answer.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export type VoiceAssistantInput = z.infer<typeof VoiceAssistantInputSchema>;
const VoiceAssistantInputSchema = z.object({
  query: z.string().describe("The user's question about farming."),
});

export type VoiceAssistantOutput = z.infer<typeof VoiceAssistantOutputSchema>;
const VoiceAssistantOutputSchema = z.object({
  answer: z
    .string()
    .describe("A concise and helpful answer to the user's farming question."),
});

export async function askFarmingQuestion(
  input: VoiceAssistantInput
): Promise<VoiceAssistantOutput> {
  const voiceAssistantFlow = ai.defineFlow(
    {
      name: 'voiceAssistantFlow',
      inputSchema: VoiceAssistantInputSchema,
      outputSchema: VoiceAssistantOutputSchema,
    },
    async (input) => {
      const prompt = ai.definePrompt(
        {
          name: 'voiceAssistantPrompt',
          input: { schema: VoiceAssistantInputSchema },
          output: { schema: VoiceAssistantOutputSchema },
          prompt: `You are an expert farming assistant. A farmer will ask you a question in their local language. 
        Your goal is to provide a simple, clear, and actionable answer in that same language.

        The user's question is:
        "{{{query}}}"

        Provide a direct and helpful response. For example, if asked about fertilizer, give a specific recommendation.
        If asked about a crop disease, you must provide clear symptoms and detailed, step-by-step treatment instructions. 
        If asked about irrigation, give a clear schedule.
        Keep the answer concise and easy to understand when spoken aloud.`,
        },
      );
      const { output } = await prompt(input);
      return output!;
    }
  );
  return voiceAssistantFlow(input);
}
