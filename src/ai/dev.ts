import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-campus-events.ts';
import '@/ai/flows/search-campus-directory.ts';
import '@/ai/flows/answer-user-queries-with-campus-data.ts';