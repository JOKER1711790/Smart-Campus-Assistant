'use client';

import { getSummary } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { AIMessage } from '@/lib/types';
import { cn } from '@/lib/utils';
import {
  FileText,
  Loader2,
  Paperclip,
  Rabbit,
  UploadCloud,
} from 'lucide-react';
import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import ReactMarkdown from 'react-markdown';
import { useFile } from '@/hooks/use-file-provider';

export default function FileUpload() {
  const { file, setFile, clearFile, setFileDataUri } = useFile();
  const [summary, setSummary] = useState<Omit<AIMessage, 'id'> | null>(null);
  const [isPending, setIsPending] = useState(false);
  const { toast } = useToast();

  const handleFileSummarization = async (file: File) => {
    setIsPending(true);
    setSummary(null);

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const fileDataUri = reader.result as string;
      setFileDataUri(fileDataUri);
      const result = await getSummary(fileDataUri);
      setSummary(result);
      if (result.type === 'error') {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.content,
        });
      }
      setIsPending(false);
    };
    reader.onerror = error => {
      console.error('Error reading file:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to read the uploaded file.',
      });
      setIsPending(false);
    };
  };

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        const droppedFile = acceptedFiles[0];
        setFile(droppedFile);
        handleFileSummarization(droppedFile);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [setFile]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
        ['.docx'],
      'application/vnd.openxmlformats-officedocument.presentationml.presentation':
        ['.pptx'],
      'text/plain': ['.txt'],
    },
    maxFiles: 1,
  });

  const handleClearFile = () => {
    clearFile();
    setSummary(null);
  };

  return (
    <div className="hidden h-screen flex-col border-l bg-card/50 lg:flex">
      <div className="flex-1 p-6">
        <div
          {...getRootProps()}
          className={cn(
            'flex h-48 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-primary/30 bg-primary/5 text-center transition-colors',
            isDragActive && 'border-primary bg-primary/10'
          )}
        >
          <input {...getInputProps()} />
          <UploadCloud className="mb-2 h-8 w-8 text-primary" />
          <p className="font-medium text-foreground">
            {isDragActive
              ? 'Drop your file here'
              : 'Drag & drop a file or click to upload'}
          </p>
          <p className="text-sm text-muted-foreground">
            PDF, DOCX, PPTX, or TXT
          </p>
        </div>

        {file && (
          <Card className="mt-6">
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5" />
                <CardTitle className="text-base font-medium">
                  {file.name}
                </CardTitle>
              </div>
              <Button
                size="sm"
                variant="ghost"
                onClick={handleClearFile}
                disabled={isPending}
              >
                Clear
              </Button>
            </CardHeader>
          </Card>
        )}

        <div className="mt-6 flex-1">
          {isPending && (
            <div className="flex flex-col items-center justify-center space-y-4 rounded-xl bg-background p-8 text-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="font-medium text-foreground">
                Summarizing your document...
              </p>
              <p className="text-sm text-muted-foreground">
                This may take a moment.
              </p>
            </div>
          )}
          {summary && summary.type !== 'error' && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline text-xl">
                  <Rabbit className="h-6 w-6" />
                  Quick Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[calc(100vh-22rem)]">
                  <div className="prose prose-sm dark:prose-invert max-w-none pr-4">
                    <ReactMarkdown>{summary.content as string}</ReactMarkdown>
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
      <div className="border-t p-4">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Paperclip className="h-4 w-4" />
            <span>Ready for your documents</span>
          </div>
          <span>BETA</span>
        </div>
      </div>
    </div>
  );
}
