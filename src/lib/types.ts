import type { ReactNode } from 'react';

export type Message = {
  id: string;
  type: 'user' | 'ai' | 'error' | 'info';
  content?: string | ReactNode;
};

export type AIMessage = Omit<Message, 'id'>;

export type Bus = {
  route: string;
  stops: string[];
  frequency: string;
  hours: string;
};

export type TimetableDay = {
  day: string;
  courses: {
    time: string;
    course: string;
    location: string;
  }[];
};

export type Event = {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
};

export type Faculty = {
  id: string;
  name: string;
  title: string;
  department: string;
  email: string;
  phone: string;
  office: string;
  avatar?: string;
};
