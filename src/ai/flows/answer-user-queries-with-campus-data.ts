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
  input: {schema: AnswerUserQueriesInputSchema},
  output: {schema: AnswerUserQueriesOutputSchema},
  prompt: `You are a helpful AI chatbot providing information about the campus.
  Use the provided context to answer the user's query.
  If the answer is not available in the context, respond that you don't have the requested information.

  Context: INSERT_RETRIEVED_CONTEXT_HERE

  Query: {{{query}}}
  Answer: `,
});

const answerUserQueriesWithCampusDataFlow = ai.defineFlow(
  {
    name: 'answerUserQueriesWithCampusDataFlow',
    inputSchema: AnswerUserQueriesInputSchema,
    outputSchema: AnswerUserQueriesOutputSchema,
  },
  async input => {
    // TODO: Implement RAG logic here to retrieve relevant context from vector store.
    // Replace INSERT_RETRIEVED_CONTEXT_HERE in the prompt with the retrieved context.
    // For now, just return a default answer.
    const promptResult = await answerUserQueriesWithCampusDataPrompt(input);
    return {
      answer: promptResult.output!.answer,
    };
  }
);
