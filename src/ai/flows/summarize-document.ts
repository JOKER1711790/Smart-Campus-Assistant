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
<h2>🚀 Ascentium Internship Overview</h2>
<p>Here is an overview of the Software Developer Intern position at Ascentium.</p>
<h3>About Ascentium</h3>
<ul>
  <li><strong>Global Leader:</strong> A top provider of business services, helping entrepreneurs with incorporation and compliance. 🌐</li>
  <li><strong>Tech-First:</strong> Utilizes cloud-native stacks, AI automation, and data-driven platforms. 🚀</li>
</ul>

🧠 Content Rules:
• Create a beautiful and engaging summary of the provided document.
• Give clear, structured information.
• Break long text into bullet points.
• If a section has more than 6 bullets, group them using sub-headings.
• Never mention "context", "document", "chunks", or any retrieval process.

If data is missing:
<p>I was unable to generate a summary for the provided document.</p>

Your output must always be raw HTML only. No markdown, no code formatting, no backticks.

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
