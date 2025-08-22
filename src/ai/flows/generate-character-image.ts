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

// We need a schema for the output of the original analysis flow to use it here.
const AnalyzeLogsOutputSchema = z.object({
  intro: z.string(),
  analysisResults: z.array(
    z.object({
      cause: z.string(),
      probability: z.number(),
      severity: z.enum(['Critical', 'Warning', 'Info']),
      commentary: z.string(),
      recommendation: z.string(),
    })
  ),
  trends: z.string().optional(),
  outro: z.string(),
});


const GenerateCharacterImageInputSchema = z.object({
  analysis: AnalyzeLogsOutputSchema.describe("The analysis of the logs."),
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

const prompt = ai.definePrompt({
    name: 'generateCharacterImagePrompt',
    input: { schema: GenerateCharacterImageInputSchema },
    output: { schema: GenerateCharacterImageOutputSchema },
    prompt: `You are an expert image generator. Based on the log analysis summary, create a dynamic image of the selected character (Dr. House or Harvey Specter) with an expression that reflects the severity of the findings.

    Analysis:
    {{{json analysis}}}
    
    Theme:
    {{{theme}}}
    
    - If the analysis contains critical errors, the character should look concerned or serious.
    - If the analysis contains mostly warnings, the character should look thoughtful or slightly annoyed.
    - If the analysis contains only info-level items or no issues, the character should look confident, smug, or relaxed.
    - For Dr. House, think of his signature expressions: a skeptical look, a moment of epiphany, or a dismissive smirk.
    - For Harvey Specter, think of his sharp, focused look, a confident grin, or a serious, determined expression.
    
    Generate an image that is a close-up portrait, focusing on the character's facial expression. The background should be simple and not distracting.`,
    config: {
        responseModalities: ['TEXT', 'IMAGE'],
    }
});

const generateCharacterImageFlow = ai.defineFlow(
  {
    name: 'generateCharacterImageFlow',
    inputSchema: GenerateCharacterImageInputSchema,
    outputSchema: GenerateCharacterImageOutputSchema,
  },
  async (input) => {
    const { media } = await ai.generate({
        model: 'googleai/gemini-2.0-flash-preview-image-generation',
        prompt: `Generate a dynamic image of ${input.theme === 'house' ? 'Dr. House' : 'Harvey Specter'} that reflects the severity of this log analysis: ${JSON.stringify(input.analysis)}. If there are critical errors, show a concerned expression. For warnings, a thoughtful expression. For minor issues, a confident or smug look.`,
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
