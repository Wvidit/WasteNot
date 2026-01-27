'use server';
/**
 * @fileOverview Identifies food items and estimates their volume from an image.
 *
 * - identifyWastedItems - A function that handles the identification of wasted food items.
 * - IdentifyWastedItemsInput - The input type for the identifyWastedItems function.
 * - IdentifyWastedItemsOutput - The return type for the identifyWastedItems function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IdentifyWastedItemsInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of leftover food, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type IdentifyWastedItemsInput = z.infer<typeof IdentifyWastedItemsInputSchema>;

const IdentifyWastedItemsOutputSchema = z.object({
  items: z.array(
    z.object({
      name: z.string().describe('The name of the food item.'),
      estimatedVolume: z.string().describe('The estimated volume of the food item (e.g., "1/2 cup", "1 slice", "1 whole").'),
    })
  ).describe('A list of identified food items and their estimated volumes.'),
});
export type IdentifyWastedItemsOutput = z.infer<typeof IdentifyWastedItemsOutputSchema>;

export async function identifyWastedItems(input: IdentifyWastedItemsInput): Promise<IdentifyWastedItemsOutput> {
  return identifyWastedItemsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'identifyWastedItemsPrompt',
  input: {schema: IdentifyWastedItemsInputSchema},
  output: {schema: IdentifyWastedItemsOutputSchema},
  prompt: `You are an AI assistant specialized in identifying food items from images and estimating their volume.

  Analyze the following image of leftover food and identify each food item present. For each item, estimate its volume (e.g., "1/2 cup", "1 slice", "1 whole").

  Return a JSON array of objects, where each object represents a food item and includes its name and estimated volume.

  Image: {{media url=photoDataUri}}

  Ensure the output is a valid JSON.
  `,
});

const identifyWastedItemsFlow = ai.defineFlow(
  {
    name: 'identifyWastedItemsFlow',
    inputSchema: IdentifyWastedItemsInputSchema,
    outputSchema: IdentifyWastedItemsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
