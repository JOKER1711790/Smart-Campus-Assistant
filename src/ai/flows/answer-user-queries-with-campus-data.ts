'use server';
/**
 * @fileOverview Implements a Genkit flow for answering user queries about campus information using RAG.
 *
 * - answerUserQueriesWithCampusData - A function that takes a user query and returns an answer using RAG.
 * - AnswerUserQueriesInput - The input type for the answerUserQueriesWithCampusData function.
 * - AnswerUserQueriesOutput - The return type for the answerUserQueriesWithCampusData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import busSchedule from '@/lib/data/bus-schedule.json';
import events from '@/lib/data/events.json';
import faculty from '@/lib/data/faculty.json';
import timetable from '@/lib/data/timetable.json';

const AnswerUserQueriesInputSchema = z.object({
  query: z.string().describe('The user query about campus information.'),
});
export type AnswerUserQueriesInput = z.infer<typeof AnswerUserQueriesInputSchema>;

const AnswerUserQueriesOutputSchema = z.object({
  answer: z.string().describe('The answer to the user query.'),
});
export type AnswerUserQueriesOutput = z.infer<typeof AnswerUserQueriesOutputSchema>;

export async function answerUserQueriesWithCampusData(input: AnswerUserQueriesInput): Promise<AnswerUserQueriesOutput> {
  return answerUserQueriesWithCampusDataFlow(input);
}

const answerUserQueriesWithCampusDataPrompt = ai.definePrompt({
  name: 'answerUserQueriesWithCampusDataPrompt',
  input: {schema: z.object({
    query: AnswerUserQueriesInputSchema.shape.query,
    context: z.string().describe('The context to use to answer the query.'),
  })},
  output: {schema: AnswerUserQueriesOutputSchema},
  prompt: `You are a helpful AI chatbot providing information about the campus.
  Use the provided context to answer the user's query.
  If the answer is not available in the context, respond that you don't have the requested information.

  Context: {{{context}}}

  Query: {{{query}}}
  Answer: `,
});

function retrieveCampusData(query: string): string {
  const context = {
    busSchedule,
    events,
    faculty,
    timetable,
  };
  return JSON.stringify(context);
}

const answerUserQueriesWithCampusDataFlow = ai.defineFlow(
  {
    name: 'answerUserQueriesWithCampusDataFlow',
    inputSchema: AnswerUserQueriesInputSchema,
    outputSchema: AnswerUserQueriesOutputSchema,
  },
  async input => {
    const context = retrieveCampusData(input.query);

    const promptResult = await answerUserQueriesWithCampusDataPrompt({
      query: input.query,
      context: context,
    });
    return {
      answer: promptResult.output!.answer,
    };
  }
);
