import type { ReactNode } from 'react';

export type Message = {
  id: string;
  type: 'user' | 'ai' | 'error';
  content?: string | ReactNode;
};

export type AIMessage = Omit<Message, 'id'>;
