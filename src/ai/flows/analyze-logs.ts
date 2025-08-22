'use server';
/**
 * @fileOverview A log analysis AI agent with theme-based commentary.
 *
 * - analyzeLogs - A function that handles the log analysis process.
 * - AnalyzeLogsInput - The input type for the analyzeLogs function.
 * - AnalyzeLogsOutput - The return type for the analyzeLogs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeLogsInputSchema = z.object({
  logs: z.string().describe('System logs, application errors, network events, and security alerts to be analyzed.'),
  severity: z.enum(['Critical', 'Warning', 'Info']).optional().describe('Optional classification of the logs by severity.'),
  theme: z.enum(['house', 'suits']).describe('The theme to use for the commentary (Dr. House or Harvey Specter).'),
  apiKey: z.string().optional().describe('Optional API key for external services or scoring.'),
});
export type AnalyzeLogsInput = z.infer<typeof AnalyzeLogsInputSchema>;

const AnalyzeLogsOutputSchema = z.object({
  intro: z.string().describe("An introductory remark in the character's voice."),
  analysisResults: z.array(
    z.object({
      cause: z.string().describe('Probable cause of the issue.'),
      probability: z.number().describe('Probability score for the cause.'),
      severity: z.enum(['Critical', 'Warning', 'Info']).describe('Severity of the issue.'),
      commentary: z.string().describe('Theme-based commentary on the issue.'),
      recommendation: z.string().describe('Actionable recommendation to mitigate the issue.'),
    })
  ).describe('Analysis results for the input logs.'),
  trends: z.string().optional().describe('Trends and frequency of errors (if available).'),
  outro: z.string().describe("A concluding remark in the character's voice."),
});
export type AnalyzeLogsOutput = z.infer<typeof AnalyzeLogsOutputSchema>;

export async function analyzeLogs(input: AnalyzeLogsInput): Promise<AnalyzeLogsOutput> {
  return analyzeLogsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeLogsPrompt',
  input: {schema: AnalyzeLogsInputSchema},
  output: {schema: AnalyzeLogsOutputSchema},
  prompt: `You are an expert IT and security log analyzer. You will analyze the provided logs and provide probable causes, severity-based ranking, and actionable recommendations.

Logs:
{{{logs}}}

Severity (if provided):
{{{severity}}}

Theme:
{{{theme}}}

API Key (if provided):
{{{apiKey}}}

You will adapt your commentary to the selected theme:
- Dr. House (house): witty, sarcastic, diagnostic remarks.
- Harvey Specter/Suits (suits): sharp, strategic guidance, prioritizing critical issues.

Start with an introductory remark in character.
Then, analyze the logs and provide the following information for each identified issue:
- cause: Probable cause of the issue.
- probability: Probability score for the cause (0-1).
- severity: Severity of the issue (Critical, Warning, or Info).
- commentary: Theme-based commentary on the issue.
- recommendation: Actionable recommendation to mitigate the issue.
Finish with a concluding remark in character.

Return the analysis results in the following JSON format:
{
  "intro": "string",
  "analysisResults": [
    {
      "cause": "string",
      "probability": number,
      "severity": "Critical | Warning | Info",
      "commentary": "string",
      "recommendation": "string"
    }
  ],
  "trends": "string", //Optional trends and frequency of errors if detected
  "outro": "string"
}
`,
});

const analyzeLogsFlow = ai.defineFlow(
  {
    name: 'analyzeLogsFlow',
    inputSchema: AnalyzeLogsInputSchema,
    outputSchema: AnalyzeLogsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
