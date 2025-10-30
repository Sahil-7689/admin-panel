"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { suggestContent } from "@/ai/flows/content-suggestions";
import { Loader2, Wand2 } from "lucide-react";

export function AiContentSuggester() {
  const [userTrends, setUserTrends] = useState("");
  const [existingContent, setExistingContent] = useState("Banners: Summer Sale, New Arrivals. FAQs: Shipping, Returns. Featured: Top-rated products.");
  const [suggestion, setSuggestion] = useState<{ suggestedContent: string; rationale?: string } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setSuggestion(null);
    try {
      const result = await suggestContent({ userTrends, existingContent });
      setSuggestion(result);
    } catch (error) {
      console.error("Failed to get content suggestions:", error);
      // You could use the `useToast` hook here to show an error
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <form onSubmit={handleSubmit}>
          <CardHeader>
            <CardTitle>AI Content Suggester</CardTitle>
            <CardDescription>
              Generate ideas for banners, FAQs, and featured sections based on user trends.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="user-trends">User Trends</Label>
              <Textarea
                id="user-trends"
                placeholder="e.g., Users are searching for 'sustainable products' and engaging with 'outdoor gear' content."
                value={userTrends}
                onChange={(e) => setUserTrends(e.target.value)}
                rows={4}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="existing-content">Existing Content (Optional)</Label>
              <Textarea
                id="existing-content"
                placeholder="A summary of current banners, FAQs, etc."
                value={existingContent}
                onChange={(e) => setExistingContent(e.target.value)}
                rows={4}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading || !userTrends.trim()}>
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Wand2 className="mr-2 h-4 w-4" />
              )}
              Generate Suggestions
            </Button>
          </CardFooter>
        </form>
      </Card>
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle>Generated Suggestions</CardTitle>
          <CardDescription>
            AI-powered content ideas ready to be implemented.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow">
          {isLoading && (
            <div className="flex items-center justify-center h-full">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          )}
          {suggestion && (
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Suggested Content:</h3>
                <div className="prose prose-sm dark:prose-invert text-muted-foreground p-4 bg-muted/50 rounded-md whitespace-pre-wrap">
                    {suggestion.suggestedContent}
                </div>
              </div>
              {suggestion.rationale && (
                <div>
                  <h3 className="font-semibold mb-2">Rationale:</h3>
                  <div className="prose prose-sm dark:prose-invert text-muted-foreground p-4 bg-muted/50 rounded-md">
                    {suggestion.rationale}
                  </div>
                </div>
              )}
            </div>
          )}
          {!isLoading && !suggestion && (
            <div className="flex items-center justify-center h-full text-center text-muted-foreground">
                <p>Enter user trends and click generate to see suggestions here.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
