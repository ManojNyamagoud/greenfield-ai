'use server';

/**
 * @fileOverview AI Market Price Prediction flow.
 *
 * This flow takes a crop name and country as input and returns the predicted market prices.
 * - predictMarketPrices - A function that handles the market price prediction process.
 * - PredictMarketPricesInput - The input type for the predictMarketPrices function.
 * - PredictMarketPricesOutput - The return type for the predictMarketPrices function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictMarketPricesInputSchema = z.object({
  cropName: z.string().describe('The name of the crop to predict market prices for.'),
  country: z.string().describe('The country to predict market prices for.'),
});
export type PredictMarketPricesInput = z.infer<typeof PredictMarketPricesInputSchema>;

const PredictMarketPricesOutputSchema = z.object({
  predictedPrices: z.string().describe('The predicted market prices for the specified crop in the specified country. Include the correct currency symbol.'),
});
export type PredictMarketPricesOutput = z.infer<typeof PredictMarketPricesOutputSchema>;

export async function predictMarketPrices(input: PredictMarketPricesInput): Promise<PredictMarketPricesOutput> {
  return predictMarketPricesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictMarketPricesPrompt',
  input: {schema: PredictMarketPricesInputSchema},
  output: {schema: PredictMarketPricesOutputSchema},
  prompt: `You are an AI assistant that predicts the market prices for crops based on historical data and current market trends for a specific country.
  Given the crop name and country, provide the predicted market prices for the next quarter. 
  
  Your output must be a concise string representing the price, including the correct currency symbol for the given country (e.g., "$275 / ton", "₹22,000 / ton").

  Crop Name: {{{cropName}}}
  Country: {{{country}}}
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
