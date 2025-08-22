import type { AnalyzeLogsOutput as GenkitAnalyzeLogsOutput } from "@/ai/flows/analyze-logs";

export type AnalysisResultItem = GenkitAnalyzeLogsOutput['analysisResults'][0];

export type AnalyzeLogsOutput = GenkitAnalyzeLogsOutput;

export type Theme = "house" | "suits";

export type Severity = "All" | "Critical" | "Warning" | "Info";
