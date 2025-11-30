'use server';

/**
 * @fileOverview AI Market Price Prediction flow.
 *
 * This flow takes a crop name as input and returns the predicted market prices.
 * - predictMarketPrices - A function that handles the market price prediction process.
 * - PredictMarketPricesInput - The input type for the predictMarketPrices function.
 * - PredictMarketPricesOutput - The return type for the predictMarketPrices function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictMarketPricesInputSchema = z.object({
  cropName: z.string().describe('The name of the crop to predict market prices for.'),
});
export type PredictMarketPricesInput = z.infer<typeof PredictMarketPricesInputSchema>;

const PredictMarketPricesOutputSchema = z.object({
  predictedPrices: z.string().describe('The predicted market prices for the specified crop.'),
});
export type PredictMarketPricesOutput = z.infer<typeof PredictMarketPricesOutputSchema>;

export async function predictMarketPrices(input: PredictMarketPricesInput): Promise<PredictMarketPricesOutput> {
  return predictMarketPricesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictMarketPricesPrompt',
  input: {schema: PredictMarketPricesInputSchema},
  output: {schema: PredictMarketPricesOutputSchema},
  prompt: `You are an AI assistant that predicts the market prices for crops based on historical data and current market trends.
  Given the crop name, provide the predicted market prices. Output should be a text string.

  Crop Name: {{{cropName}}}
  `,
});

const predictMarketPricesFlow = ai.defineFlow(
  {
    name: 'predictMarketPricesFlow',
    inputSchema: PredictMarketPricesInputSchema,
    outputSchema: PredictMarketPricesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
