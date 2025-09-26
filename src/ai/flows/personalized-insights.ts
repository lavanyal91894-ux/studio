'use server';

/**
 * @fileOverview AI-powered insights and suggestions for self-improvement based on tracked habits, goals, and calendar events.
 *
 * - getPersonalizedInsights - A function that returns personalized insights and suggestions.
 * - PersonalizedInsightsInput - The input type for the getPersonalizedInsights function.
 * - PersonalizedInsightsOutput - The return type for the getPersonalizedInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedInsightsInputSchema = z.object({
  habits: z.string().describe('A list of tracked habits and their progress.'),
  goals: z.string().describe('A list of daily/weekly goals and their status.'),
  calendarEvents: z.string().describe('A list of upcoming calendar events with details.'),
});
export type PersonalizedInsightsInput = z.infer<typeof PersonalizedInsightsInputSchema>;

const PersonalizedInsightsOutputSchema = z.object({
  insights: z.string().describe('Personalized insights and suggestions for self-improvement.'),
});
export type PersonalizedInsightsOutput = z.infer<typeof PersonalizedInsightsOutputSchema>;

export async function getPersonalizedInsights(input: PersonalizedInsightsInput): Promise<PersonalizedInsightsOutput> {
  return personalizedInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedInsightsPrompt',
  input: {schema: PersonalizedInsightsInputSchema},
  output: {schema: PersonalizedInsightsOutputSchema},
  prompt: `You are a personal AI assistant providing personalized insights and suggestions for self-improvement.

  Analyze the following data to provide actionable advice and recommendations to the user:

  Tracked Habits: {{{habits}}}
  Goals: {{{goals}}}
  Calendar Events: {{{calendarEvents}}}

  Provide concise and specific insights, focusing on areas where the user can optimize their daily routines and achieve better results.
  Consider the user's goals, habits, and calendar events to provide context-aware suggestions.
  What can the user do to optimize their habits and daily routines given their goals and calendar events?
  Be friendly and encouraging.
  `,
});

const personalizedInsightsFlow = ai.defineFlow(
  {
    name: 'personalizedInsightsFlow',
    inputSchema: PersonalizedInsightsInputSchema,
    outputSchema: PersonalizedInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
