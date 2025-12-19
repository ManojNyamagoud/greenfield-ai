'use server';
/**
 * @fileOverview AI Crop Disease Detection flow.
 *
 * This flow allows users to upload plant leaf images and receive AI-driven
 * diagnoses of possible diseases, along with severity levels and treatment plans.
 *
 * @exports `detectCropDisease` - An async function that takes an image of a plant leaf and crop name as input
 * and returns the predicted disease, severity, and treatment steps.
 * @exports `DetectCropDiseaseInput` - The input type for the `detectCropDisease` function.
 * @exports `DetectCropDiseaseOutput` - The output type for the `detectCropDisease` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectCropDiseaseInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a plant leaf, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type DetectCropDiseaseInput = z.infer<typeof DetectCropDiseaseInputSchema>;

const DetectCropDiseaseOutputSchema = z.object({
  cropName: z.string().describe('The name of the crop identified from the image.'),
  diseaseName: z.string().describe('The predicted name of the disease.'),
  severity: z.string().describe('The severity level of the disease (e.g., low, medium, high).'),
  treatmentSteps: z
    .string()
    .describe('Detailed treatment steps to address the identified disease.'),
});
export type DetectCropDiseaseOutput = z.infer<typeof DetectCropDiseaseOutputSchema>;

export async function detectCropDisease(input: DetectCropDiseaseInput): Promise<DetectCropDiseaseOutput> {
  return detectCropDiseaseFlow(input);
}

const detectCropDiseasePrompt = ai.definePrompt({
  name: 'detectCropDiseasePrompt',
  input: {schema: DetectCropDiseaseInputSchema},
  output: {schema: DetectCropDiseaseOutputSchema},
  prompt: `You are an AI assistant specialized in diagnosing plant diseases from leaf images. 
  
  First, identify the crop from the provided image. Then, analyze the image for any diseases.
  
  Provide the identified crop name, the disease name, its severity, and the treatment steps.

  Image: {{media url=photoDataUri}}
  
  Respond concisely by filling out the output schema.
 `,
});

const detectCropDiseaseFlow = ai.defineFlow(
  {
    name: 'detectCropDiseaseFlow',
    inputSchema: DetectCropDiseaseInputSchema,
    outputSchema: DetectCropDiseaseOutputSchema,
  },
  async input => {
    const {output} = await detectCropDiseasePrompt(input);
    return output!;
  }
);
