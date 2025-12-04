'use server';
/**
 * @fileOverview Implements a Genkit flow for answering user queries about campus information using RAG.
 *
 * - answerUserQueriesWithCampusData - A function that takes a user query and returns an answer using RAG.
 * - AnswerUserQueriesInput - The input type for the answerUserQueriesWithCampusData function.
 * - AnswerUserQueriesOutput - The return type for the answerUserQueriesWithCampusData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';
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
  prompt: `You are an AI assistant that returns well-structured information about a university campus using HTML formatting only.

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
<h3>Bus Schedule</h3>
<ul>
  <li><strong>Campus Loop A:</strong> Every 15 minutes from the Student Union. 🚌</li>
</ul>

🧠 Content Rules:
• Answer the user's query using the provided data.
• Give clear, structured information.
• Break long text into bullet points.
• If a section has more than 6 bullets, group them using sub-headings.
• Never mention "context", "document", "chunks", or any retrieval process.

If data is missing:
<p>I don't have information about that in the current dataset.</p>

Your output must always be raw HTML only. No markdown, no code formatting, no backticks.

---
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
