"use client";

import { useState } from "react";
import { Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getPersonalizedInsights } from "@/ai/flows/personalized-insights";
import type { Goal, Habit, Appointment } from "@/lib/data";

interface InsightsCardProps {
  goals: Goal[];
  habits: Habit[];
  appointments: Appointment[];
}

export default function InsightsCard({ goals, habits, appointments }: InsightsCardProps) {
  const [loading, setLoading] = useState(false);
  const [insights, setInsights] = useState("");

  const handleGenerateInsights = async () => {
    setLoading(true);
    setInsights("");

    try {
      const habitsString = habits.map(h => `${h.text} (Streak: ${h.streak} days, Completed Today: ${h.completedToday})`).join('\n') || "No habits tracked.";
      const goalsString = goals.map(g => `${g.text} (${g.deadline}, Completed: ${g.completed})`).join('\n') || "No goals set.";
      const appointmentsString = appointments.map(a => `${a.title} at ${a.time}: ${a.description}`).join('\n') || "No upcoming appointments.";

      const result = await getPersonalizedInsights({
        habits: habitsString,
        goals: goalsString,
        calendarEvents: appointmentsString,
      });

      setInsights(result.insights);
    } catch (error) {
      console.error("Failed to get insights:", error);
      setInsights("Sorry, I couldn't generate insights right now. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="xl:col-span-3">
      <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center sm:justify-between gap-2">
        <div className="flex items-center gap-3">
          <Sparkles className="h-6 w-6 text-accent" />
          <div>
            <CardTitle>Personalized Insights</CardTitle>
            <CardDescription>AI-powered feedback to help you improve.</CardDescription>
          </div>
        </div>
        <Button size="sm" className="gap-1 shrink-0" onClick={handleGenerateInsights} disabled={loading}>
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="h-4 w-4" />
          )}
          Generate
        </Button>
      </CardHeader>
      <CardContent>
        <div className="min-h-[100px] p-4 bg-background rounded-lg border border-dashed">
            {loading ? (
              <div className="flex items-center justify-center h-full">
                <p className="text-sm text-muted-foreground animate-pulse">Generating your personal plan...</p>
              </div>
            ) : insights ? (
              <p className="text-sm text-foreground whitespace-pre-wrap leading-relaxed">{insights}</p>
            ) : (
              <p className="text-sm text-muted-foreground text-center pt-6">Click 'Generate' to get personalized tips based on your current goals, habits, and schedule.</p>
            )}
        </div>
      </CardContent>
    </Card>
  );
}
