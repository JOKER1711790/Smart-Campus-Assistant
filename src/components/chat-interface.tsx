'use client';

import { getSummary, sendMessage } from '@/app/actions';
import { CampusLogo } from '@/components/campus-logo';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import type { Message } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Bot, Loader2, Mic, Plus, Send, Settings, Sparkles, User } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import DOMPurify from 'isomorphic-dompurify';
import { EventCard } from '@/components/event-card';
import { FacultyCard } from '@/components/faculty-card';

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isPending, setIsPending] = useState(false);
  const [fileDataUri, setFileDataUri] = useState<string | null>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    setTimeout(() => {
      if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector(
          'div[data-radix-scroll-area-viewport]',
        ) as HTMLDivElement | null;
        if (viewport) {
          viewport.scrollTop = viewport.scrollHeight;
        }
      }
    }, 100);
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsPending(true);
    setMessages([]);
    setFileDataUri(null);

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const dataUri = reader.result as string;

      const userMessage: Message = {
        id: crypto.randomUUID(),
        type: 'user',
        content: `File uploaded: ${file.name}`,
      };
      setMessages(prev => [...prev, userMessage]);
      scrollToBottom();

      const summaryResult = await getSummary(dataUri);

      const summaryMessage: Message = {
        id: crypto.randomUUID(),
        type: summaryResult.type === 'error' ? 'ai' : summaryResult.type,
        content: summaryResult.content,
      };

      if (summaryResult.type === 'error') {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: summaryResult.content,
        });
      }

      setMessages(prev => [...prev, summaryMessage]);
      setFileDataUri(dataUri);
      setIsPending(false);
      inputRef.current?.focus();
    };
    reader.onerror = () => {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to read the file.',
      });
      setIsPending(false);
    };

    e.target.value = '';
  };

  const handleSendMessage = async (query: string) => {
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

    const aiResponse = await sendMessage(query, fileDataUri ?? undefined);

    const aiMessage: Message = {
      id: crypto.randomUUID(),
      type: aiResponse.type === 'error' ? 'ai' : aiResponse.type,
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
    handleSendMessage(input);
  };

  const quickActionButtons = [
    {
      label: 'Upcoming Events',
      query: 'Show me upcoming events',
    },
    {
      label: 'Bus Schedule',
      query: 'What is the bus schedule?',
    },
    {
      label: 'Faculty Directory',
      query: 'Find a professor in the computer science department',
    },
  ];

  const renderContent = (message: Message) => {
    if (message.type === 'user') {
      return <p className="whitespace-pre-wrap">{message.content as string}</p>;
    }

    if (typeof message.content === 'object' && message.content !== null) {
      const data = message.content as any;
      if (data.events) {
        return (
          <div className="space-y-4">
            {data.events.map((event: any) => (
              <EventCard key={event.name} event={event} />
            ))}
          </div>
        );
      }
      if (data.faculty) {
        return (
          <div className="space-y-4">
            {data.faculty.map((faculty: any) => (
              <FacultyCard key={faculty.name} faculty={faculty} />
            ))}
          </div>
        );
      }
    }

    if (typeof message.content === 'string') {
      return (
        <div
          className="prose prose-sm dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(message.content),
          }}
        />
      );
    }

    return null;
  };


  return (
    <div className="relative flex h-screen w-full flex-col bg-background">
      <header className="flex h-16 shrink-0 items-center justify-between border-b bg-card/50 px-4 backdrop-blur-sm md:px-6">
        <CampusLogo />
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon">
            <Settings className="h-5 w-5" />
          </Button>
        </div>
      </header>

      <main className="relative flex-1 overflow-hidden">
        <ScrollArea className="h-full" ref={scrollAreaRef}>
          <div className="container mx-auto max-w-3xl space-y-8 px-4 pt-8 pb-40">
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center space-y-4 pt-16">
                <Bot className="h-16 w-16 text-primary" />
                <h1 className="text-2xl font-semibold">
                  How can I help you today?
                </h1>
                <div className="flex flex-wrap justify-center gap-2 pt-4">
                  {quickActionButtons.map(action => (
                    <Button
                      key={action.label}
                      variant="outline"
                      onClick={() => handleSendMessage(action.query)}
                    >
                      {action.label}
                    </Button>
                  ))}
                </div>
              </div>
            )}
            {messages.map(message => (
              <div
                key={message.id}
                className={cn(
                  'flex items-start gap-4',
                  message.type === 'user' && 'justify-end',
                )}
              >
                {message.type === 'ai' && (
                  <Avatar className="h-8 w-8 border bg-primary text-primary-foreground">
                    <AvatarFallback className="bg-transparent">
                      <Sparkles className="h-5 w-5" />
                    </AvatarFallback>
                  </Avatar>
                )}

                <div
                  className={cn(
                    'max-w-[85%] rounded-2xl p-4 text-sm',
                    message.type === 'user'
                      ? 'rounded-br-none bg-primary text-primary-foreground'
                      : 'rounded-bl-none bg-ai-chat-bubble',
                  )}
                >
                 {renderContent(message)}
                </div>

                {message.type === 'user' && (
                  <Avatar className="h-8 w-8 border">
                    <AvatarFallback>
                      <User className="h-5 w-5" />
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}

            {isPending && messages.length > 0 && (
              <div className="flex items-start gap-4">
                <Avatar className="h-8 w-8 border bg-primary text-primary-foreground">
                  <AvatarFallback className="bg-transparent">
                    <Sparkles className="h-5 w-5" />
                  </AvatarFallback>
                </Avatar>
                <div className="max-w-[85%] rounded-2xl rounded-bl-none bg-ai-chat-bubble p-4 text-sm">
                  <Loader2 className="h-5 w-5 animate-spin text-primary" />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />
      </main>

      <footer className="absolute bottom-0 z-10 w-full p-4">
        <div className="container mx-auto max-w-3xl">
          <form
            onSubmit={handleFormSubmit}
            className="flex w-full items-center rounded-full border border-input bg-secondary shadow-sm"
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileSelected}
              className="hidden"
              accept=".pdf,.docx,.pptx,.txt"
            />
            <Button
              type="button"
              size="icon"
              variant="ghost"
              className="ml-2 h-10 w-10 shrink-0 rounded-full"
              onClick={() => fileInputRef.current?.click()}
              disabled={isPending}
            >
              <Plus className="h-5 w-5" />
              <span className="sr-only">Add a file</span>
            </Button>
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
              placeholder="Ask anything..."
              className="min-h-[56px] flex-1 resize-none border-0 bg-transparent px-2 py-3.5 text-base focus:ring-0 focus-visible:ring-0"
              disabled={isPending}
            />

            <div className="mr-2 flex items-center gap-1">
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className="h-10 w-10 shrink-0 rounded-full"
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
                className="h-10 w-10 shrink-0 rounded-full bg-send-button text-white transition-all duration-300 hover:bg-send-button/90"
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
