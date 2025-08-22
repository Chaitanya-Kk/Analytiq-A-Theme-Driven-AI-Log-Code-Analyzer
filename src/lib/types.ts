import type { AnalyzeLogsOutput as GenkitAnalyzeLogsOutput, AnalyzeLogsInput } from "@/ai/flows/analyze-logs";

export type AnalysisResultItem = {
  cause: string;
  probability: number;
  severity: "Critical" | "Warning" | "Info";
  commentary: string;
  recommendation: string;
};

export type AnalyzeLogsOutput = GenkitAnalyzeLogsOutput;

export type Theme = "house" | "suits";

export type Severity = "All" | "Critical" | "Warning" | "Info";
