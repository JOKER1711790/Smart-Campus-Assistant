'use client';

import { sendMessage } from '@/app/actions';
import { CampusLogo } from '@/components/campus-logo';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import type { Message } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Loader2, Mic, Send, Sparkles, User } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { useFile } from '@/hooks/use-file-provider';

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      type: 'ai',
      content:
        "Hello! I'm your Smart Campus Assistant. Upload a document to ask questions about it, or ask me about bus schedules, campus events, and more.",
    },
  ]);
  const [input, setInput] = useState('');
  const [isPending, setIsPending] = useState(false);
  const { fileDataUri, clearFile } = useFile();
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Clear chat when a new file is uploaded (or cleared)
    setMessages([
      {
        id: 'welcome',
        type: 'ai',
        content: fileDataUri
          ? "I'm ready to answer questions about your document."
          : "Hello! I'm your Smart Campus Assistant. Upload a document to ask questions about it, or ask me about bus schedules, campus events, and more.",
      },
    ]);
  }, [fileDataUri]);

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

  const quickActions = [
    {
      label: 'Find a faculty member',
      query: 'Who is the head of the History department?',
    },
    {
      label: 'Summarize campus events',
      query: 'What events are happening on campus this week?',
    },
    { label: 'Check bus schedule', query: 'When is the next Campus Loop bus?' },
  ];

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
                      : 'rounded-bl-none bg-ai-chat-bubble'
                  )}
                >
                  {typeof message.content === 'string' &&
                  message.type === 'ai' ? (
                    <div className="prose prose-sm dark:prose-invert max-w-none">
                      <ReactMarkdown>{message.content}</ReactMarkdown>
                    </div>
                  ) : (
                    <p className="whitespace-pre-wrap">{message.content}</p>
                  )}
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
            {isPending && (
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
      </main>
      <footer className="shrink-0 border-t bg-transparent">
        <div className="container mx-auto max-w-3xl p-4">
          <div className="mb-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {quickActions.map(action => (
              <Button
                key={action.label}
                variant="outline"
                size="sm"
                className="h-auto justify-start py-2 text-left text-xs"
                onClick={() => handleSendMessage(action.query)}
                disabled={isPending || !!fileDataUri}
              >
                {action.label}
              </Button>
            ))}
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
              placeholder={
                fileDataUri
                  ? 'Ask a question about your document...'
                  : 'Ask a question about the campus...'
              }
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
