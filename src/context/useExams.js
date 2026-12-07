import { createContext, useContext } from 'react';

export const ExamContext = createContext(null);

export function useExams() {
  const ctx = useContext(ExamContext);
  if (!ctx) {
    throw new Error('useExams must be used within an ExamProvider');
  }
  return ctx;
}
