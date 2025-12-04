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
  prompt: `You are an expert at answering questions about documents in a visually engaging and structured way.

Use the provided document to answer the user's question. If the answer is not in the document, state that you cannot find the answer in the provided text.

**Response Format & Style Guide:**

1.  **Direct Answer First**:
    *   Start with a concise, direct answer to the user's question.

2.  **Structured Details**:
    *   Use **bolded headings** for different parts of the answer.
    *   Use bullet points (\`*\`) for lists or to break down information.
    *   End each bullet point with a relevant emoji.
    *   Use **bold text** to highlight key terms, names, or data.

---

**Example of Desired Output Structure:**

> **The Role: Software Developer Intern (Chennai, India)**
> *   This is a 1-year internship starting in **January 2026** with a competitive stipend. 🗓️💰
> *   You'll be a "polyglot coding wizard" building scalable solutions in a dynamic tech hub. 💻✨
>
> **Key Responsibilities**
> *   **Full-stack development:** Collaborate using polyglot tools (.Net/NodeJS/Python for backend, React/Next.js for UIs). 🛠️
> *   **Integration:** Work with Azure, Docker, Kubernetes, and GraphQL. 🔗

---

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
