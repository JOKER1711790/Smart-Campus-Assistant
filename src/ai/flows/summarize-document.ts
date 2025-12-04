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
  prompt: `You are an expert at creating beautiful and engaging summaries of academic or professional documents.

Your response must be formatted using Markdown and include emojis to make it visually appealing. Follow the structure and style of the example provided below.

**Summary Format & Style Guide:**

1.  **Main Title**:
    *   Start with a single, relevant emoji.
    *   Follow with a concise, descriptive title for the document. The title should be on its own line.

2.  **Introduction/About Section**:
    *   Create a section with a bolded heading like **About [Topic]** or **Introduction**.
    *   Use bullet points (\`*\`) to list key introductory facts or background information.
    *   End each bullet point with a relevant emoji.
    *   Use **bold text** to highlight key terms within this section.

3.  **Key Sections (The Core of the Summary)**:
    *   Create distinct sections for the main topics of the document.
    *   Each section must have a bolded heading (e.g., **The Role**, **Key Responsibilities**).
    *   Under each heading, use bullet points (\`*\`) to detail the information.
    *   Each bullet point should be a complete, descriptive sentence and end with a relevant emoji.
    *   Use **bold text** to emphasize important keywords, dates, or concepts.

---

**Example of Desired Output Structure:**

> Here's an overview of the **Software Developer Intern** position at Ascentium:📌
>
> **About Ascentium**
> *   Ascentium is a global leader in business services, empowering entrepreneurs with seamless incorporation, compliance, and fiduciary solutions. 🌐
> *   They utilize a tech-first approach with cloud-native stacks, AI automation, and data-driven platforms. 🚀
>
> **The Role: Software Developer Intern (Chennai, India)**
> *   This is a 1-year internship starting in **January 2026** with a competitive stipend. 🗓️💰
> *   The role involves collaborative innovation, impacting client portals, compliance automations, and visa workflows. 🤝
>
> **Key Responsibilities**
> *   **Full-stack development:** Collaborate using polyglot tools (.Net/NodeJS/Python for backend, React/Next.js for UIs) to enhance a global platform. 🛠️
> *   **Integration:** Work with Azure, Docker, Kubernetes, and GraphQL to optimize data flows. 🔗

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
