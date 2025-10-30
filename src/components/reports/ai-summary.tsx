"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { getSummarizedReportFindings } from "@/ai/flows/summarized-report";
import type { ReportData, SummarizedFindingsOutput } from "@/ai/flows/summarized-report";
import { Loader2, TestTube2 } from "lucide-react";

const reportData: ReportData = {
    reportTitle: "Monthly User Engagement",
    reportDescription: "A report detailing user activity, session duration, and feature usage for the past month.",
    dataFields: ["userId", "sessions", "avgDurationMinutes", "featureXUsage", "featureYUsage", "platform"],
    data: [
      { userId: 'u001', sessions: 25, avgDurationMinutes: 15, featureXUsage: 10, featureYUsage: 5, platform: 'iOS' },
      { userId: 'u002', sessions: 15, avgDurationMinutes: 25, featureXUsage: 2, featureYUsage: 12, platform: 'Android' },
      { userId: 'u003', sessions: 30, avgDurationMinutes: 12, featureXUsage: 15, featureYUsage: 3, platform: 'Web' },
      { userId: 'u004', sessions: 10, avgDurationMinutes: 35, featureXUsage: 1, featureYUsage: 9, platform: 'iOS' },
      { userId: 'u005', sessions: 45, avgDurationMinutes: 8, featureXUsage: 25, featureYUsage: 2, platform: 'Android' },
    ]
  };

export function AiReportSummary() {
  const [summary, setSummary] = useState<SummarizedFindingsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerateSummary = async () => {
    setIsLoading(true);
    setSummary(null);
    try {
      const result = await getSummarizedReportFindings(reportData);
      setSummary(result);
    } catch (error) {
      console.error("Failed to get report summary:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>AI-Powered Report Summary</CardTitle>
        <CardDescription>
          Get key insights from the report data without manual analysis.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        {isLoading && (
          <div className="flex items-center justify-center h-full">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        )}
        {summary && (
          <div className="prose prose-sm dark:prose-invert text-muted-foreground p-4 bg-muted/50 rounded-md whitespace-pre-wrap">
            {summary.summary}
          </div>
        )}
        {!isLoading && !summary && (
           <div className="flex items-center justify-center h-full text-center text-muted-foreground">
               <p>Click "Generate Summary" to get AI-powered insights on the current report data.</p>
           </div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleGenerateSummary} disabled={isLoading}>
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <TestTube2 className="mr-2 h-4 w-4" />
          )}
          Generate Summary
        </Button>
      </CardFooter>
    </Card>
  );
}
