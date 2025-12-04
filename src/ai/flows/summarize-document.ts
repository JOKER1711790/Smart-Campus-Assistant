'use server';
/**
 * @fileOverview A flow for summarizing documents.
 *
 * - summarizeDocument - A function that takes a document and returns a summary.
 * - SummarizeDocumentInput - The input type for the summarizeDocument function.
 * - SummarizeDocumentOutput - The return type for the summarizeDocument function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SummarizeDocumentInputSchema = z.object({
  documentDataUri: z
    .string()
    .describe(
      "A document to be summarized, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'"
    ),
});
export type SummarizeDocumentInput = z.infer<typeof SummarizeDocumentInputSchema>;

const SummarizeDocumentOutputSchema = z.object({
  summary: z.string().describe('The summary of the document.'),
});
export type SummarizeDocumentOutput = z.infer<typeof SummarizeDocumentOutputSchema>;

export async function summarizeDocument(
  input: SummarizeDocumentInput
): Promise<SummarizeDocumentOutput> {
  return summarizeDocumentFlow(input);
}

const summarizeDocumentPrompt = ai.definePrompt({
  name: 'summarizeDocumentPrompt',
  input: { schema: SummarizeDocumentInputSchema },
  output: { schema: SummarizeDocumentOutputSchema },
  prompt: `You are an expert at creating beautiful and engaging summaries of academic documents.

  Your response must be formatted using Markdown and include emojis to make it visually appealing.

  **Summary Format:**

  1.  **Main Title:** Start with a relevant emoji followed by a concise, descriptive title for the document.
  2.  **Introduction:** Provide a brief introductory paragraph explaining the core concepts. Use emojis where appropriate (e.g., 📌).
  3.  **Key Sections:**
      *   Use a numbered list for main points (e.g., 1., 2., 3.).
      *   Each point should have a title with a relevant emoji (e.g., 💧, 🐄, 🌱, 🌡, 🚜).
      *   Provide a short description for each point.
      *   Follow up with a bulleted list (using ✔ or similar emojis) to highlight benefits or key features.
      *   Use **bold** text to emphasize important terms.

  **Example Output Structure:**

  > 🌾 Introduction to Smart Agriculture Using IoT
  >
  > 📌 **What Is Smart Agriculture?**
  >
  > Smart Agriculture — also called **Precision Farming** — refers to the use of Internet of Things (IoT) technologies to optimize agricultural operations...
  >
  > 🔑 **Key Applications & Benefits**
  >
  > 💧 **1. Precision Irrigation**
  >
  > Uses soil moisture sensors + weather data to deliver the right amount of water at the right time.
  >
  > ✔ Water conservation
  > ✔ Automated irrigation based on real-time soil conditions
  >
  > 🚜 **2. Smart Farm Equipment**
  >
  > Traditional tools become intelligent with automation + connectivity.
  >
  > ✔ GPS-powered autonomous tractors for plowing, sowing & harvesting
  > ✔ IoT-enabled drones for aerial crop surveillance

  ---

  **Document to Summarize:**
  {{media url=documentDataUri}}
  `,
});

const summarizeDocumentFlow = ai.defineFlow(
  {
    name: 'summarizeDocumentFlow',
    inputSchema: SummarizeDocumentInputSchema,
    outputSchema: SummarizeDocumentOutputSchema,
  },
  async input => {
    const { output } = await summarizeDocumentPrompt(input);
    return output!;
  }
);
