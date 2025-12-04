import type { ReactNode } from 'react';

export type Event = {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
};

export type Bus = {
  route: string;
  stops: string[];
  frequency: string;
  hours: string;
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

export type TimetableCourse = {
  time: string;
  course: string;
  location: string;
};

export type TimetableDay = {
  day: string;
  courses: TimetableCourse[];
};

export type Message = {
  id: string;
  type: 'user' | 'ai' | 'component' | 'error';
  content?: string | ReactNode;
  component?: 'timetable' | 'bus-schedule' | 'events' | 'faculty';
  data?: any;
};

export type AIMessage = Omit<Message, 'id'>;
