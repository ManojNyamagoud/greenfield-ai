'use server';

/**
 * @fileOverview Summarizes farm expenses and provides insights for cost savings.
 *
 * - summarizeFarmExpenses - A function that takes farm expense data and returns a summary with potential cost-saving insights.
 * - SummarizeFarmExpensesInput - The input type for the summarizeFarmExpenses function.
 * - SummarizeFarmExpensesOutput - The return type for the summarizeFarmExpenses function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeFarmExpensesInputSchema = z.object({
  expensesData: z
    .string()
    .describe(
      'A string containing the farm expense data, including categories and amounts.'
    ),
});
export type SummarizeFarmExpensesInput = z.infer<
  typeof SummarizeFarmExpensesInputSchema
>;

const SummarizeFarmExpensesOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A summary of the farm expenses, including key spending patterns and potential areas for cost savings.'
    ),
  insights: z
    .string()
    .describe(
      'AI-powered insights and recommendations for optimizing farm expenses.'
    ),
});

export type SummarizeFarmExpensesOutput = z.infer<
  typeof SummarizeFarmExpensesOutputSchema
>;

export async function summarizeFarmExpenses(
  input: SummarizeFarmExpensesInput
): Promise<SummarizeFarmExpensesOutput> {
  return summarizeFarmExpensesFlow(input);
}

const summarizeFarmExpensesPrompt = ai.definePrompt({
  name: 'summarizeFarmExpensesPrompt',
  input: {schema: SummarizeFarmExpensesInputSchema},
  output: {schema: SummarizeFarmExpensesOutputSchema},
  prompt: `You are an AI assistant that helps farmers understand their spending and save money.
  Analyze the following farm expense data and provide a summary of spending patterns along with insights for potential cost savings.

  Expense Data:
  {{expensesData}}

  Respond in a concise and actionable manner.
  `,
});

const summarizeFarmExpensesFlow = ai.defineFlow(
  {
    name: 'summarizeFarmExpensesFlow',
    inputSchema: SummarizeFarmExpensesInputSchema,
    outputSchema: SummarizeFarmExpensesOutputSchema,
  },
  async input => {
    const {output} = await summarizeFarmExpensesPrompt(input);
    return output!;
  }
);
