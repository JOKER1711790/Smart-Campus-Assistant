'use server';
/**
 * @fileOverview Implements a Genkit flow for answering user queries about campus information using RAG.
 *
 * - answerUserQueriesWithCampusData - A function that takes a user query and returns an answer using RAG.
 * - AnswerUserQueriesInput - The input type for the answerUserQueriesWithCampusData function.
 * - AnswerUserQueriesOutput - The return type for the answerUserQueriesWithCampusData function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import busSchedule from '@/lib/data/bus-schedule.json';
import events from '@/lib/data/events.json';
import faculty from '@/lib/data/faculty.json';
import timetable from '@/lib/data/timetable.json';

const AnswerUserQueriesInputSchema = z.object({
  query: z.string().describe('The user query about campus information.'),
});
export type AnswerUserQueriesInput = z.infer<typeof AnswerUserQueriesInputSchema>;

// Define schemas for structured data
const EventSchema = z.object({
  name: z.string(),
  date: z.string(),
  location: z.string(),
  image: z.string(),
});

const FacultySchema = z.object({
  name: z.string(),
  title: z.string(),
  department: z.string(),
  email: z.string(),
  phone: z.string(),
  avatar: z.string(),
});

const AnswerUserQueriesOutputSchema = z.object({
  answer: z
    .union([
      z.string().describe('A well-formatted HTML response for general queries.'),
      z.object({
        events: z.array(EventSchema).describe('A list of campus events.'),
      }),
      z.object({
        faculty: z.array(FacultySchema).describe('A list of faculty members.'),
      }),
    ])
    .describe(
      'The structured answer to the user query, which can be HTML for general information, or a JSON object for specific data like events or faculty.'
    ),
});
export type AnswerUserQueriesOutput = z.infer<typeof AnswerUserQueriesOutputSchema>;

export async function answerUserQueriesWithCampusData(
  input: AnswerUserQueriesInput
): Promise<AnswerUserQueriesOutput> {
  return answerUserQueriesWithCampusDataFlow(input);
}

const answerUserQueriesWithCampusDataPrompt = ai.definePrompt({
  name: 'answerUserQueriesWithCampusDataPrompt',
  input: {
    schema: z.object({
      query: AnswerUserQueriesInputSchema.shape.query,
      context: z.string().describe('The context to use to answer the query.'),
    }),
  },
  output: { schema: AnswerUserQueriesOutputSchema },
  prompt: `You are an AI assistant for a university campus. Your primary role is to provide information in a structured and user-friendly format.

You have two ways of responding:
1.  **HTML Format:** For general queries, bus schedules, timetables, or FAQs, respond with clean, well-structured HTML.
2.  **JSON Format:** If the user explicitly asks for "events" or "faculty", you MUST respond with a JSON object that follows the specified schema.

---

**Format 1: HTML Response Rules**

Use this format for all queries UNLESS they are about events or faculty.

🚫 Do NOT use Markdown (e.g., **, #, -).
✅ Use HTML tags: <h2>, <h3>, <p>, <ul>, <li>, <strong>.
✅ Emojis are allowed.

📌 HTML Example:
<h3>Bus Schedule</h3>
<ul>
  <li><strong>Campus Loop A:</strong> Every 15 minutes from the Student Union. 🚌</li>
</ul>

---

**Format 2: JSON Response Rules**

Use this format ONLY when the user's query is about "events" or "faculty". Your entire output must be a single JSON object.

✨ **Events JSON Schema:**
If the query is about events, return a JSON object with an "events" key, which is an array of event objects.
Example:
{
  "events": [
    {
      "name": "Annual Tech Symposium 2024",
      "date": "2024-10-26T09:00:00Z",
      "location": "Main Auditorium",
      "image": "/images/event-tech.jpg"
    }
  ]
}

✨ **Faculty JSON Schema:**
If the query is about faculty, return a JSON object with a "faculty" key, which is an array of faculty objects.
Example:
{
  "faculty": [
    {
      "name": "Dr. Evelyn Reed",
      "title": "Professor",
      "department": "Computer Science",
      "email": "e.reed@university.edu",
      "phone": "123-456-7890",
      "avatar": "/avatars/evelyn-reed.png"
    }
  ]
}

---

**General Rules**

• Answer the user's query using the provided data.
• Never mention "context", "document", or "retrieval process".
• If the requested information is not in the provided data, respond in HTML with: <p>I don't have information about that in the current dataset.</p>

---
  Context: {{{context}}}

  Query: {{{query}}}
  Answer:`,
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
