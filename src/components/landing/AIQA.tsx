"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { speechTherapyQA } from "@/ai/flows/speech-therapy-qa";
import { Loader2, Sparkles } from "lucide-react";

export default function AIQA() {
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setAnswer("");

    try {
      const result = await speechTherapyQA({ query });
      if (result?.answer) {
        setAnswer(result.answer);
      } else {
        throw new Error("Received an empty answer.");
      }
    } catch (error) {
      console.error("AI QA Error:", error);
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: "Could not get a response. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-16 md:py-24 bg-secondary/50">
      <div className="container max-w-3xl mx-auto">
        <Card className="shadow-xl">
          <CardHeader className="text-center items-center">
            <Sparkles className="w-12 h-12 text-primary mb-2" />
            <CardTitle className="text-3xl md:text-4xl font-headline">
              Have Questions? Ask Our AI Assistant!
            </CardTitle>
            <CardDescription className="md:text-lg mt-2">
              Get instant answers to your questions about speech therapy.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="flex gap-2">
              <Input
                type="text"
                placeholder="e.g., What causes a lisp?"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                disabled={isLoading}
                className="text-base"
              />
              <Button type="submit" disabled={isLoading || !query.trim()}>
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Ask
              </Button>
            </form>
          </CardContent>
          { (isLoading || answer) && (
             <CardFooter>
                <Card className="w-full bg-background">
                    <CardContent className="p-6">
                    {isLoading && (
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <Loader2 className="h-5 w-5 animate-spin"/>
                            <span>Thinking...</span>
                        </div>
                    )}
                    {answer && <p className="whitespace-pre-wrap">{answer}</p>}
                    </CardContent>
                </Card>
            </CardFooter>
          )}
        </Card>
      </div>
    </section>
  );
}
