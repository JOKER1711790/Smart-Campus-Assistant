'use client';

import { sendMessage } from '@/app/actions';
import { CampusLogo } from '@/components/campus-logo';
import BusScheduleCard from '@/components/info-cards/bus-schedule-card';
import EventsCard from '@/components/info-cards/events-card';
import FacultyCard from '@/components/info-cards/faculty-card';
import TimetableCard from '@/components/info-cards/timetable-card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import type { Message } from '@/lib/types';
import { cn } from '@/lib/utils';
import {
  BotIcon,
  Bus,
  CalendarDays,
  Contact,
  Loader2,
  Mic,
  Send,
  Sparkles,
  User,
} from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';

const componentMap = {
  timetable: TimetableCard,
  'bus-schedule': BusScheduleCard,
  events: EventsCard,
  faculty: FacultyCard,
};

const QuickActionButton = ({
  Icon,
  label,
  onClick,
}: {
  Icon: React.ElementType;
  label: string;
  onClick: () => void;
}) => (
  <Button
    variant="outline"
    className="flex-1 justify-start gap-3 bg-card/50 backdrop-blur-sm sm:flex-initial"
    onClick={onClick}
  >
    <Icon className="h-4 w-4 text-primary" />
    <span className="hidden sm:inline">{label}</span>
  </Button>
);

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      type: 'ai',
      content:
        "Hello! I'm CampusWise, your smart campus assistant. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState('');
  const [isPending, setIsPending] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    setTimeout(() => {
      if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector(
          'div[data-radix-scroll-area-viewport]'
        );
        if (viewport) {
          viewport.scrollTop = viewport.scrollHeight;
        }
      }
    }, 100);
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (query: string) => {
    if (!query.trim() || isPending) return;

    setIsPending(true);
    setInput('');
    const userMessage: Message = {
      id: crypto.randomUUID(),
      type: 'user',
      content: query,
    };

    setMessages(prev => [...prev, userMessage]);
    scrollToBottom();

    const aiResponse = await sendMessage(query);

    const aiMessage: Message = {
      id: crypto.randomUUID(),
      type: aiResponse.type === 'error' ? 'ai' : aiResponse.type,
      // @ts-ignore
      component: aiResponse.component,
      // @ts-ignore
      data: aiResponse.data,
      content: aiResponse.content,
    };

    if (aiResponse.type === 'error') {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: aiResponse.content,
      });
    }

    setMessages(prev => [...prev, aiMessage]);
    setIsPending(false);
    inputRef.current?.focus();
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSubmit(input);
  };

  const handleQuickAction = (query: string) => {
    handleSubmit(query);
  };

  return (
    <div className="flex h-screen w-full flex-col bg-background">
      <header className="flex h-16 shrink-0 items-center justify-center border-b bg-card/50 px-4 backdrop-blur-sm md:px-6">
        <CampusLogo />
      </header>
      <main className="flex-1 overflow-hidden">
        <ScrollArea className="h-full" ref={scrollAreaRef}>
          <div className="container mx-auto max-w-3xl space-y-8 px-4 py-8">
            {messages.map(message => (
              <div
                key={message.id}
                className={cn(
                  'flex items-start gap-4',
                  message.type === 'user' && 'justify-end'
                )}
              >
                {message.type === 'ai' && (
                  <Avatar className="h-9 w-9 border">
                    <AvatarFallback>
                      <BotIcon className="h-5 w-5 text-primary" />
                    </AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={cn(
                    'max-w-[85%] rounded-2xl p-4 text-sm',
                    message.type === 'user'
                      ? 'rounded-br-none bg-primary text-primary-foreground'
                      : 'rounded-bl-none bg-card shadow-sm'
                  )}
                >
                  {message.component && message.data ? (
                    React.createElement(
                      componentMap[
                        message.component as keyof typeof componentMap
                      ],
                      { data: message.data }
                    )
                  ) : typeof message.content === 'string' ? (
                    <p className="whitespace-pre-wrap">{message.content}</p>
                  ) : (
                    message.content
                  )}
                </div>
                {message.type === 'user' && (
                  <Avatar className="h-9 w-9 border">
                    <AvatarFallback>
                      <User className="h-5 w-5" />
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
            {isPending && (
              <div className="flex items-start gap-4">
                <Avatar className="h-9 w-9 border">
                  <AvatarFallback>
                    <BotIcon className="h-5 w-5 text-primary" />
                  </AvatarFallback>
                </Avatar>
                <div className="max-w-[85%] rounded-2xl rounded-bl-none bg-card p-4 text-sm shadow-sm">
                  <Loader2 className="h-5 w-5 animate-spin text-primary" />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </main>
      <footer className="shrink-0 border-t bg-transparent">
        <div className="container mx-auto max-w-3xl p-4">
          <div className="mb-4 flex flex-wrap justify-center gap-2">
            <QuickActionButton
              Icon={CalendarDays}
              label="View Timetable"
              onClick={() => handleQuickAction('View Timetable')}
            />
            <QuickActionButton
              Icon={Bus}
              label="Bus Schedule"
              onClick={() => handleQuickAction('Show Bus Schedule')}
            />
            <QuickActionButton
              Icon={Sparkles}
              label="Upcoming Events"
              onClick={() => handleQuickAction('See Upcoming Events')}
            />
            <QuickActionButton
              Icon={Contact}
              label="Faculty Directory"
              onClick={() => handleQuickAction('Find Faculty')}
            />
          </div>
          <form
            onSubmit={handleFormSubmit}
            className="relative flex items-end gap-2"
          >
            <Textarea
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleFormSubmit(e);
                }
              }}
              placeholder="Ask about schedules, events, or anything else..."
              className="min-h-12 max-h-48 flex-1 resize-none rounded-2xl bg-card p-3 pr-24 shadow-sm"
              disabled={isPending}
            />
            <div className="absolute bottom-2 right-2 flex gap-1">
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className="h-9 w-9 rounded-full"
                onClick={() =>
                  toast({
                    title: 'Feature not available',
                    description: 'Voice input is not yet implemented.',
                  })
                }
                disabled={isPending}
              >
                <Mic className="h-4 w-4" />
                <span className="sr-only">Use voice</span>
              </Button>
              <Button
                type="submit"
                size="icon"
                className="h-9 w-9 rounded-full bg-primary text-primary-foreground transition-all duration-300 hover:bg-primary/90"
                disabled={isPending || !input.trim()}
              >
                {isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                <span className="sr-only">Send message</span>
              </Button>
            </div>
          </form>
        </div>
      </footer>
    </div>
  );
}
