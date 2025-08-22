
'use server';
/**
 * @fileOverview A character image generation AI agent.
 *
 * - generateCharacterImage - A function that handles the character image generation process.
 * - GenerateCharacterImageInput - The input type for the generateCharacterImage function.
 * - GenerateCharacterImageOutput - The return type for the generateCharacterImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import type { AnalysisResultItem } from '@/lib/types';


const GenerateCharacterImageInputSchema = z.object({
  analysisItem: z.custom<AnalysisResultItem>().describe("A single analysis result item from the logs."),
  theme: z.enum(['house', 'suits']).describe('The theme to use for the character (Dr. House or Harvey Specter).'),
});

export type GenerateCharacterImageInput = z.infer<typeof GenerateCharacterImageInputSchema>;

const GenerateCharacterImageOutputSchema = z.object({
    imageUrl: z.string().url().describe("The data URI of the generated image."),
});

export type GenerateCharacterImageOutput = z.infer<typeof GenerateCharacterImageOutputSchema>;

export async function generateCharacterImage(input: GenerateCharacterImageInput): Promise<GenerateCharacterImageOutput> {
  return generateCharacterImageFlow(input);
}

const generateCharacterImageFlow = ai.defineFlow(
  {
    name: 'generateCharacterImageFlow',
    inputSchema: GenerateCharacterImageInputSchema,
    outputSchema: GenerateCharacterImageOutputSchema,
  },
  async (input) => {
    
    let expression = 'a confident or smug look';
    if (input.analysisItem.severity === 'Critical') {
        expression = 'a concerned or serious expression';
    } else if (input.analysisItem.severity === 'Warning') {
        expression = 'a thoughtful or slightly annoyed expression';
    }

    const { media } = await ai.generate({
        model: 'googleai/gemini-2.0-flash-preview-image-generation',
        prompt: `Generate a dynamic, close-up portrait image of ${input.theme === 'house' ? 'Dr. House' : 'Harvey Specter'} with ${expression}. The background should be simple and not distracting. The focus should be on the character's facial expression which reflects the severity of this log analysis item: ${JSON.stringify(input.analysisItem)}`,
        config: {
            responseModalities: ['TEXT', 'IMAGE'],
        },
    });

    if (!media || !media.url) {
      throw new Error('Image generation failed.');
    }

    return { imageUrl: media.url };
  }
);
