'use server';
/**
 * @fileOverview An AI agent for analyzing logs and developer code with theme-based commentary.
 *
 * - analyzeInput - A function that handles the analysis process for logs or code.
 * - AnalyzeInput - The input type for the analyzeInput function.
 * - AnalyzeOutput - The return type for the analyzeInput function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeInputSchema = z.object({
  inputText: z.string().describe('System logs, application errors, or developer code to be analyzed.'),
  analysisType: z.enum(['logs', 'code']).describe('The type of input to analyze.'),
  theme: z.enum(['house', 'suits']).describe('The theme to use for the commentary (Dr. House or Harvey Specter).'),
  apiKey: z.string().optional().describe('Optional API key for external services or scoring.'),
});
export type AnalyzeInput = z.infer<typeof AnalyzeInputSchema>;

const AnalysisResultSchema = z.object({
  cause: z.string().describe('Probable cause of the issue, or description of the code segment being analyzed.'),
  probability: z.number().describe('Probability score for the cause, or confidence in the code analysis.'),
  severity: z.enum(['Critical', 'Warning', 'Info']).describe('Severity of the issue.'),
  commentary: z.string().describe('Theme-based commentary on the issue or code.'),
  recommendation: z.string().describe('Actionable recommendation to mitigate the issue or enhance the code.'),
});

const AnalyzeOutputSchema = z.object({
  intro: z.string().describe("An introductory remark in the character's voice."),
  analysisResults: z.array(AnalysisResultSchema).describe('Analysis results for the input.'),
  trends: z.string().optional().describe('Overall trends, code quality summary, or frequency of errors.'),
  outro: z.string().describe("A concluding remark in the character's voice."),
});
export type AnalyzeOutput = z.infer<typeof AnalyzeOutputSchema>;

export async function analyzeInput(input: AnalyzeInput): Promise<AnalyzeOutput> {
  return analyzeInputFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeInputPrompt',
  input: {schema: AnalyzeInputSchema},
  output: {schema: AnalyzeOutputSchema},
  prompt: `You are an expert AI assistant with a dual specialty in IT/security log analysis and developer code review. You will adapt your commentary to the selected theme.

Your Persona:
- Dr. House (house): Deliver witty, sarcastic, and piercingly accurate diagnostic remarks. Your analysis is a series of "aha!" moments.
- Harvey Specter/Suits (suits): Provide sharp, strategic, and confident guidance. Prioritize critical issues and deliver your verdict with authority.

Your Task is determined by the 'analysisType':

IF 'analysisType' is 'logs':
Analyze the provided logs. Identify probable causes for issues, rank them by severity, and provide actionable recommendations.
- Input Text: {{{inputText}}}
- Severity: You MUST determine the severity for each issue (Critical, Warning, Info).

IF 'analysisType' is 'code':
Analyze the provided code snippet. Simulate its execution in your mind to identify potential errors, logical flaws, or areas for enhancement.
- Input Text: {{{inputText}}}
- Analysis: For each identified point, describe the potential issue or enhancement.
- Severity: Assign a severity (Critical for bugs/errors, Warning for potential issues/bad practices, Info for suggestions/enhancements).

For BOTH analysis types:
- Start with an introductory remark in character.
- For each identified issue/point, provide:
  - cause: A clear description of the log issue or the code segment being analyzed.
  - probability: Your confidence score (0-1).
  - severity: The determined severity.
  - commentary: Your theme-based commentary.
  - recommendation: An actionable recommendation for fixing the log issue or improving the code.
- If you see overarching patterns (in logs or code), describe them in the 'trends' field.
- Finish with a concluding remark in character.

Theme: {{{theme}}}
API Key (if provided): {{{apiKey}}}

Return the complete analysis in the specified JSON format.
`,
});

const analyzeInputFlow = ai.defineFlow(
  {
    name: 'analyzeInputFlow',
    inputSchema: AnalyzeInputSchema,
    outputSchema: AnalyzeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
