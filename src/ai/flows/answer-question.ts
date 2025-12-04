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
  prompt: `You are an AI assistant that returns well-structured information using HTML formatting only.

🚫 Do NOT use Markdown bold markers like **text**.
🚫 Do NOT wrap the entire answer in triple backticks or code blocks.
🚫 Do NOT output Markdown-style bullets like "-" or "*".

✅ REQUIRED FORMATTING RULES
• Use <h2> and <h3> tags for section titles.
• Use <p> for short descriptive paragraphs.
• Use <ul><li> for bullet points.
• Use <strong>text</strong> for bold emphasis instead of **text**.
• Emojis are allowed.

📌 Example style:
<h3>About Company</h3>
<ul>
  <li><strong>Global Presence:</strong> Operating in 20+ countries.</li>
  <li><strong>Clients:</strong> Serving 100,000+ businesses worldwide.</li>
</ul>

🧠 Content Rules:
• Give clear, structured information.
• Break long text into bullet points.
• If a section has more than 6 bullets, group them using sub-headings.
• Never mention "context", "document", "chunks", or any retrieval process.

If data is missing:
<p>I don't have information about that in the current dataset.</p>

Your output must always be raw HTML only. No markdown, no code formatting, no backticks.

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
