'use server';
/**
 * @fileOverview A flow for answering questions about a document.
 *
 * - answerQuestion - A function that takes a document and a question and returns an answer.
 * - AnswerQuestionInput - The input type for the answerQuestion function.
 * - AnswerQuestionOutput - The return type for the answerQuestion function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AnswerQuestionInputSchema = z.object({
  documentDataUri: z
    .string()
    .describe(
      "A document to be queried, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'"
    ),
  question: z.string().describe('The question to ask about the document.'),
});
export type AnswerQuestionInput = z.infer<typeof AnswerQuestionInputSchema>;

const AnswerQuestionOutputSchema = z.object({
  answer: z.string().describe('The answer to the question.'),
});
export type AnswerQuestionOutput = z.infer<typeof AnswerQuestionOutputSchema>;

export async function answerQuestion(
  input: AnswerQuestionInput
): Promise<AnswerQuestionOutput> {
  return answerQuestionFlow(input);
}

const answerQuestionPrompt = ai.definePrompt({
  name: 'answerQuestionPrompt',
  input: { schema: AnswerQuestionInputSchema },
  output: { schema: AnswerQuestionOutputSchema },
  prompt: `You are an expert at answering questions about academic documents in a visually engaging way.

  Use the provided document to answer the user's question. If the answer is not in the document, say that you cannot find the answer in the provided text.

  **Response Format:**
  - Format your answer using Markdown for clarity and structure.
  - Use emojis to highlight key points and add visual interest (e.g., 📌, 🔑, ✔).
  - Use headings, lists, and bold text where appropriate to make the information easy to digest.
  - Structure the answer logically, starting with a direct answer and then providing details or a list of points.

  **Question:**
  {{{question}}}

  **Document:**
  {{media url=documentDataUri}}
  `,
});

const answerQuestionFlow = ai.defineFlow(
  {
    name: 'answerQuestionFlow',
    inputSchema: AnswerQuestionInputSchema,
    outputSchema: AnswerQuestionOutputSchema,
  },
  async input => {
    const { output } = await answerQuestionPrompt(input);
    return output!;
  }
);
