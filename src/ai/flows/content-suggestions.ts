// src/ai/flows/content-suggestions.ts
'use server';
/**
 * @fileOverview A content suggestion AI agent based on user trends.
 *
 * - suggestContent - A function that handles the content suggestion process.
 * - ContentSuggestionInput - The input type for the suggestContent function.
 * - ContentSuggestionOutput - The return type for the suggestContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContentSuggestionInputSchema = z.object({
  userTrends: z
    .string()
    .describe(
      'A description of current user trends. This should be a detailed analysis of what users are currently interested in, based on app usage data, search queries, and other relevant metrics.'
    ),
  existingContent: z
    .string()
    .optional()
    .describe(
      'A summary of the existing content (banners, FAQs, featured sections) in the application.'
    ),
});
export type ContentSuggestionInput = z.infer<typeof ContentSuggestionInputSchema>;

const ContentSuggestionOutputSchema = z.object({
  suggestedContent: z
    .string()
    .describe(
      'Suggested content for banners, FAQs, and featured sections, based on the provided user trends and existing content.  The content should be actionable and directly usable in the application.'
    ),
  rationale: z
    .string()
    .optional()
    .describe(
      'A brief explanation of why the content is suggested, and how it aligns with user trends.  Explain why it will benefit the user.'
    ),
});
export type ContentSuggestionOutput = z.infer<typeof ContentSuggestionOutputSchema>;

export async function suggestContent(input: ContentSuggestionInput): Promise<ContentSuggestionOutput> {
  return contentSuggestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'contentSuggestionPrompt',
  input: {schema: ContentSuggestionInputSchema},
  output: {schema: ContentSuggestionOutputSchema},
  prompt: `You are an expert content strategist.  Your job is to suggest new content for a Firebase Admin Dashboard application, based on current user trends.

You are provided with a description of current user trends, as well as a summary of existing content in the application.  Your goal is to identify opportunities to create new content that will be valuable to users.

User Trends: {{{userTrends}}}

Existing Content: {{{existingContent}}}

Based on these trends and content, suggest content for banners, FAQs, and featured sections. The content should be actionable and directly usable in the application. Also provide a brief explanation of why the content is suggested, and how it aligns with user trends, and why it will benefit the user.
`,
});

const contentSuggestionFlow = ai.defineFlow(
  {
    name: 'contentSuggestionFlow',
    inputSchema: ContentSuggestionInputSchema,
    outputSchema: ContentSuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
