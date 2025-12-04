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

  - **Main Title:** Start with a single relevant emoji followed by a concise, descriptive title for the document.
  - **Introduction:** Write a brief introductory paragraph explaining the core concepts. Use emojis where appropriate. You can use bold to highlight key terms.
  - **Key Sections:**
      *   Use a numbered list for main points (e.g., 1., 2., 3.).
      *   Each point must have a title that starts with an emoji and is formatted in **bold**. (e.g., 💧 **Precision Irrigation**).
      *   Provide a short, descriptive paragraph for each point.
      *   Follow up with a bulleted list (using ✔) to highlight benefits or key features. Each bullet point should be a complete, descriptive sentence.
      *   Use **bold** text to emphasize important terms within paragraphs.

  **Example Output Structure:**

  > 🌾 Introduction to Smart Agriculture Using IoT
  >
  > 📌 **What Is Smart Agriculture?**
  >
  > Smart Agriculture, also known as **Precision Farming**, is the innovative application of **Internet of Things (IoT)** technologies to revolutionize farming practices...
  >
  > 🔑 **Key Applications & Benefits**
  >
  > 1.  💧 **Precision Irrigation**
  >
  >     IoT-based systems use soil moisture data to optimize water usage, ensuring crops receive the precise amount of water at the ideal time.
  >
  >     ✔ **Water Conservation**: Prevents over-irrigation and significantly reduces water waste.
  >     ✔ **Automated Control**: Systems intelligently turn irrigation on/off based on real-time soil levels and weather forecasts.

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
