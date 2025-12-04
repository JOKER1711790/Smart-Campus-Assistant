'use server';

/**
 * @fileOverview Searches the campus directory for a faculty member's contact information.
 *
 * - searchCampusDirectory - A function that handles the search for faculty contact information.
 * - SearchCampusDirectoryInput - The input type for the searchCampusDirectory function.
 * - SearchCampusDirectoryOutput - The return type for the searchCampusDirectory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SearchCampusDirectoryInputSchema = z.object({
  facultyDescription: z
    .string()
    .describe('A description of the faculty member to search for.'),
});
export type SearchCampusDirectoryInput = z.infer<typeof SearchCampusDirectoryInputSchema>;

const SearchCampusDirectoryOutputSchema = z.object({
  facultyName: z.string().describe('The name of the faculty member.'),
  facultyTitle: z.string().describe('The title of the faculty member.'),
  facultyDepartment: z.string().describe('The department of the faculty member.'),
  facultyEmail: z.string().describe('The email address of the faculty member.'),
  facultyPhone: z.string().describe('The phone number of the faculty member.'),
  facultyOffice: z.string().describe('The office location of the faculty member.'),
});
export type SearchCampusDirectoryOutput = z.infer<typeof SearchCampusDirectoryOutputSchema>;

export async function searchCampusDirectory(input: SearchCampusDirectoryInput): Promise<SearchCampusDirectoryOutput> {
  return searchCampusDirectoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'searchCampusDirectoryPrompt',
  input: {schema: SearchCampusDirectoryInputSchema},
  output: {schema: SearchCampusDirectoryOutputSchema},
  prompt: `You are a helpful assistant that searches the campus directory for faculty members.

  Given the following description of a faculty member, find their contact information in the campus directory.

  Description: {{{facultyDescription}}}
  
  Return the faculty member's name, title, department, email, phone number, and office location.
`,
});

const searchCampusDirectoryFlow = ai.defineFlow(
  {
    name: 'searchCampusDirectoryFlow',
    inputSchema: SearchCampusDirectoryInputSchema,
    outputSchema: SearchCampusDirectoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
