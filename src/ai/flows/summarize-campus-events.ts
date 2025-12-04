'use server';
/**
 * @fileOverview Summarizes upcoming campus events based on user queries.
 *
 * - summarizeCampusEvents - A function that takes a user query and returns a summary of relevant campus events.
 * - SummarizeCampusEventsInput - The input type for the summarizeCampusEvents function.
 * - SummarizeCampusEventsOutput - The return type for the summarizeCampusEvents function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeCampusEventsInputSchema = z.object({
  query: z.string().describe('The user query about campus events.'),
});
export type SummarizeCampusEventsInput = z.infer<
  typeof SummarizeCampusEventsInputSchema
>;

const SummarizeCampusEventsOutputSchema = z.object({
  summary: z.string().describe('A summary of upcoming campus events.'),
});
export type SummarizeCampusEventsOutput = z.infer<
  typeof SummarizeCampusEventsOutputSchema
>;

export async function summarizeCampusEvents(
  input: SummarizeCampusEventsInput
): Promise<SummarizeCampusEventsOutput> {
  return summarizeCampusEventsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeCampusEventsPrompt',
  input: {schema: SummarizeCampusEventsInputSchema},
  output: {schema: SummarizeCampusEventsOutputSchema},
  prompt: `You are a campus event summarizer bot.

  Summarize upcoming campus events based on the user's query.

  Query: {{{query}}} `,
});

const summarizeCampusEventsFlow = ai.defineFlow(
  {
    name: 'summarizeCampusEventsFlow',
    inputSchema: SummarizeCampusEventsInputSchema,
    outputSchema: SummarizeCampusEventsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
