'use server';

import { summarizeDocument } from '@/ai/flows';
import type { AIMessage } from '@/lib/types';

export async function getSummary(
  fileDataUri: string
): Promise<Omit<AIMessage, 'id'>> {
  if (!fileDataUri) {
    return {
      type: 'error',
      content: 'No file provided for summarization.',
    };
  }
  try {
    const result = await summarizeDocument({ documentDataUri: fileDataUri });
    return { type: 'text', content: result.summary };
  } catch (error) {
    console.error('AI Error:', error);
    return {
      type: 'error',
      content:
        'An error occurred while summarizing the document. Please try again.',
    };
  }
}

export async function sendMessage(
  message: string
): Promise<Omit<AIMessage, 'id'>> {
  if (!message || message.trim().length === 0) {
    return { type: 'error', content: 'Message cannot be empty.' };
  }

  // Placeholder for Q&A functionality
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        type: 'text',
        content:
          "I'm ready to answer questions about your documents once you upload them!",
      });
    }, 1000);
  });
}
