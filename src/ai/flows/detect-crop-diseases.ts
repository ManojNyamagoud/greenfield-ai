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
  cropName: z.string().describe('The name of the crop (e.g., Tomato, Corn).'),
});
export type DetectCropDiseaseInput = z.infer<typeof DetectCropDiseaseInputSchema>;

const DetectCropDiseaseOutputSchema = z.object({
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
  prompt: `You are an AI assistant specialized in diagnosing plant diseases from leaf images. Analyze the provided image for the specified crop and provide the disease name, severity, and treatment steps.

  Crop Name: {{{cropName}}}
  Image: {{media url=photoDataUri}}
  
  Respond concisely with the disease name, severity, and treatment steps.
  Follow this format:
  {
    "diseaseName": "disease name",
    "severity": "severity level",
    "treatmentSteps": "treatment steps"
  }`,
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
