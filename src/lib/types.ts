export type AnalysisResultItem = {
  cause: string;
  probability: number;
  severity: "Critical" | "Warning" | "Info";
  commentary: string;
  recommendation: string;
};

export type AnalyzeLogsOutput = {
  analysisResults: AnalysisResultItem[];
  trends?: string;
};

export type Theme = "house" | "suits";

export type Severity = "All" | "Critical" | "Warning" | "Info";
