import type { AnalyzeOutput as GenkitAnalyzeOutput } from "@/ai/flows/analyze-logs";

export type AnalysisResultItem = GenkitAnalyzeOutput['analysisResults'][0];

export type AnalyzeOutput = GenkitAnalyzeOutput;

export type Theme = "house" | "suits";
