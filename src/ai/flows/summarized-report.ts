// Summarized findings on reports and analytics, that highlight statistically significant information, so the administrator can quickly understand key insights without manually analyzing the data.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const ReportDataSchema = z.object({
  reportTitle: z.string().describe('The title of the report.'),
  reportDescription: z.string().describe('A brief description of the report.'),
  dataFields: z.array(z.string()).describe('The fields contained within the report data.'),
  data: z.array(z.record(z.any())).describe('The report data as an array of records.'),
});

export type ReportData = z.infer<typeof ReportDataSchema>;

const SummarizedFindingsOutputSchema = z.object({
  summary: z.string().describe('A summary of the key statistically significant findings in the report.'),
});

export type SummarizedFindingsOutput = z.infer<typeof SummarizedFindingsOutputSchema>;

export async function getSummarizedReportFindings(reportData: ReportData): Promise<SummarizedFindingsOutput> {
  return summarizedReportFindingsFlow(reportData);
}

const summarizedReportFindingsPrompt = ai.definePrompt({
  name: 'summarizedReportFindingsPrompt',
  input: {schema: ReportDataSchema},
  output: {schema: SummarizedFindingsOutputSchema},
  prompt: `You are an expert data analyst. You are tasked with summarizing the key findings of a report.

  Report Title: {{{reportTitle}}}
  Report Description: {{{reportDescription}}}

  The report contains the following fields: {{#each dataFields}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

  Report Data:
  {{#each data}}
    {{@key}}: {{this}}
  {{/each}}

  Please provide a summary of the key statistically significant findings in the report. Focus on trends, correlations, and outliers.
  Do not include any introduction or conclusion.
  `,
});

const summarizedReportFindingsFlow = ai.defineFlow(
  {
    name: 'summarizedReportFindingsFlow',
    inputSchema: ReportDataSchema,
    outputSchema: SummarizedFindingsOutputSchema,
  },
  async input => {
    const {output} = await summarizedReportFindingsPrompt(input);
    return output!;
  }
);
