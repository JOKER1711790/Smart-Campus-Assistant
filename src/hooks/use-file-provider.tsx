'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

type FileContextType = {
  file: File | null;
  setFile: (file: File | null) => void;
  fileDataUri: string | null;
  setFileDataUri: (uri: string | null) => void;
  clearFile: () => void;
};

const FileContext = createContext<FileContextType | undefined>(undefined);

export const FileProvider = ({ children }: { children: ReactNode }) => {
  const [file, setFile] = useState<File | null>(null);
  const [fileDataUri, setFileDataUri] = useState<string | null>(null);

  const clearFile = () => {
    setFile(null);
    setFileDataUri(null);
  };

  return (
    <FileContext.Provider
      value={{ file, setFile, fileDataUri, setFileDataUri, clearFile }}
    >
      {children}
    </FileContext.Provider>
  );
};

export const useFile = () => {
  const context = useContext(FileContext);
  if (context === undefined) {
    throw new Error('useFile must be used within a FileProvider');
  }
  return context;
};
