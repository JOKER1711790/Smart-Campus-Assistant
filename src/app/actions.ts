'use server';

import {
  answerUserQueriesWithCampusData,
  searchCampusDirectory,
  summarizeCampusEvents,
} from '@/ai/flows';
import type { AIMessage } from '@/lib/types';

const QUICK_ACTIONS: Record<string, string> = {
  'view timetable': 'timetable',
  'show bus schedule': 'bus-schedule',
  'see upcoming events': 'events',
  'find faculty': 'faculty',
};

async function getQuickActionResponse(
  action: string
): Promise<Omit<AIMessage, 'id'>> {
  switch (action) {
    case 'timetable':
      const timetableData = (await import('@/lib/data/timetable.json')).default;
      return { type: 'component', component: 'timetable', data: timetableData };
    case 'bus-schedule':
      const busData = (await import('@/lib/data/bus-schedule.json')).default;
      return { type: 'component', component: 'bus-schedule', data: busData };
    case 'events':
      const eventData = (await import('@/lib/data/events.json')).default;
      return { type: 'component', component: 'events', data: eventData };
    case 'faculty':
      const facultyData = (await import('@/lib/data/faculty.json')).default;
      return { type: 'component', component: 'faculty', data: facultyData };
    default:
      return { type: 'text', content: "Sorry, I can't do that." };
  }
}

async function getAIResponse(query: string): Promise<Omit<AIMessage, 'id'>> {
  try {
    const lowerQuery = query.toLowerCase();

    if (
      lowerQuery.includes('event') ||
      lowerQuery.includes('symposium') ||
      lowerQuery.includes('festival')
    ) {
      const result = await summarizeCampusEvents({ query });
      return { type: 'text', content: result.summary };
    }

    if (
      lowerQuery.includes('faculty') ||
      lowerQuery.includes('professor') ||
      lowerQuery.includes('contact') ||
      lowerQuery.includes('directory')
    ) {
      const result = await searchCampusDirectory({ facultyDescription: query });
      return { type: 'component', component: 'faculty', data: [result] };
    }

    const result = await answerUserQueriesWithCampusData({ query });
    const answer =
      result.answer ||
      "I'm sorry, I couldn't find an answer to that question. My knowledge base is still growing.";
    return { type: 'text', content: answer };
  } catch (error) {
    console.error('AI Error:', error);
    return {
      type: 'error',
      content:
        'An error occurred while communicating with the AI. Please try again later.',
    };
  }
}

export async function sendMessage(
  message: string
): Promise<Omit<AIMessage, 'id'>> {
  if (!message || message.trim().length === 0) {
    return { type: 'error', content: 'Message cannot be empty.' };
  }

  const quickAction = QUICK_ACTIONS[message.toLowerCase().trim()];

  if (quickAction) {
    return getQuickActionResponse(quickAction);
  }

  return getAIResponse(message);
}
