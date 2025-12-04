import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-document.ts';
import '@/ai/flows/answer-question.ts';
import '@/ai/flows/answer-user-queries-with-campus-data.ts';
