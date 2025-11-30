'use server';

/**
 * @fileOverview Soil analysis AI agent.
 *
 * - analyzeSoilQuality - A function that handles the soil analysis process.
 * - AnalyzeSoilQualityInput - The input type for the analyzeSoilQuality function.
 * - AnalyzeSoilQualityOutput - The return type for the analyzeSoilQuality function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeSoilQualityInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the soil, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzeSoilQualityInput = z.infer<typeof AnalyzeSoilQualityInputSchema>;

const AnalyzeSoilQualityOutputSchema = z.object({
  texture: z.string().describe('The texture of the soil (e.g., sandy, silty, clay).'),
  qualityScore: z.number().describe('A numerical score indicating the overall quality of the soil (0-100).'),
  phIndication: z.string().describe('An indication of the soil pH level (e.g., acidic, neutral, alkaline).'),
  suggestedCrops: z.array(z.string()).describe('A list of crops that are well-suited for this soil type.'),
  fertilizerDosageRecommendation: z.string().describe('Recommendation for fertilizer dosage based on the soil analysis.'),
});
export type AnalyzeSoilQualityOutput = z.infer<typeof AnalyzeSoilQualityOutputSchema>;

export async function analyzeSoilQuality(input: AnalyzeSoilQualityInput): Promise<AnalyzeSoilQualityOutput> {
  return analyzeSoilQualityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeSoilQualityPrompt',
  input: {schema: AnalyzeSoilQualityInputSchema},
  output: {schema: AnalyzeSoilQualityOutputSchema},
  prompt: `You are an expert soil analyst. Analyze the provided soil image and provide the following information:

- Soil Texture: Describe the texture of the soil based on the image (e.g., sandy, silty, clay).
- Quality Score: Provide a numerical score (0-100) indicating the overall quality of the soil.
- pH Indication: Indicate the soil pH level (e.g., acidic, neutral, alkaline).
- Suggested Crops: Suggest a list of crops that are well-suited for this soil type.
- Fertilizer Dosage Recommendation: Provide a recommendation for fertilizer dosage based on the soil analysis.

Use the following image of the soil for your analysis:

{{media url=photoDataUri}}`,
});

const analyzeSoilQualityFlow = ai.defineFlow(
  {
    name: 'analyzeSoilQualityFlow',
    inputSchema: AnalyzeSoilQualityInputSchema,
    outputSchema: AnalyzeSoilQualityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
