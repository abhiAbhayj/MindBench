import { useCallback, useMemo, useState } from 'react';
import { EXAM_DIRECTORY, EXAM_DIRECTORY_MAP } from '../data/examDirectory';
import { CATEGORIES, EXAMS_DATA } from '../data/examsData';
import { materializeDirectoryExam } from '../utils/examGenerator';
import {
  loadAttempts,
  loadCustomExams,
  saveAttempts,
  saveCustomExams,
} from '../utils/storage';
import { ExamContext } from './useExams';

export function ExamProvider({ children }) {
  const [attempts, setAttempts] = useState(() => loadAttempts());
  const [customExams, setCustomExams] = useState(() => loadCustomExams());

  const featuredExams = useMemo(() => [...customExams, ...EXAMS_DATA], [customExams]);
  const allIndexedExams = useMemo(
    () => [...customExams, ...EXAMS_DATA, ...EXAM_DIRECTORY],
    [customExams]
  );

  const addCustomExam = useCallback((newExam) => {
    setCustomExams((prev) => {
      const updated = [newExam, ...prev.filter((e) => e.id !== newExam.id)];
      saveCustomExams(updated);
      return updated;
    });
    return newExam;
  }, []);

  const updateCustomExam = useCallback((updatedExam) => {
    setCustomExams((prev) => {
      const exists = prev.some((e) => e.id === updatedExam.id);
      const next = exists
        ? prev.map((e) => (e.id === updatedExam.id ? updatedExam : e))
        : [updatedExam, ...prev];
      saveCustomExams(next);
      return next;
    });
    return updatedExam;
  }, []);

  const removeCustomExam = useCallback((examId) => {
    setCustomExams((prev) => {
      const next = prev.filter((e) => e.id !== examId);
      saveCustomExams(next);
      return next;
    });
  }, []);

  const recordAttempt = useCallback((attempt) => {
    setAttempts((prev) => {
      const updated = [attempt, ...prev];
      saveAttempts(updated);
      return updated;
    });
    return attempt;
  }, []);

  const clearHistory = useCallback(() => {
    setAttempts([]);
    saveAttempts([]);
  }, []);

  const getExamById = useCallback(
    (examId) => {
      const custom = customExams.find((exam) => exam.id === examId);
      if (custom) return custom;

      const preset = EXAMS_DATA.find((exam) => exam.id === examId);
      if (preset) return preset;

      const dirEntry = EXAM_DIRECTORY_MAP[examId];
      if (dirEntry) return materializeDirectoryExam(dirEntry);

      return null;
    },
    [customExams]
  );

  const getAttemptById = useCallback(
    (attemptId) => attempts.find((attempt) => attempt.id === attemptId) || null,
    [attempts]
  );

  const getExamAttempts = useCallback(
    (examId) => attempts.filter((attempt) => attempt.examId === examId),
    [attempts]
  );

  const getSeenQuestionIdsForExam = useCallback(
    (examId) =>
      attempts
        .filter((attempt) => attempt.examId === examId)
        .flatMap((attempt) => attempt.questionIds || []),
    [attempts]
  );

  const getBestResultForExam = useCallback(
    (examId) => {
      const examAttempts = attempts.filter((attempt) => attempt.examId === examId);
      if (examAttempts.length === 0) return null;
      return examAttempts.reduce((best, current) =>
        current.percentage > best.percentage ? current : best
      );
    },
    [attempts]
  );

  const dashboardStats = useMemo(() => {
    const totalAttempts = attempts.length;
    const uniqueExamsAttempted = new Set(attempts.map((a) => a.examId)).size;
    const averageAccuracy =
      totalAttempts > 0
        ? Math.round(
            (attempts.reduce((sum, a) => sum + a.accuracy, 0) / totalAttempts) * 10
          ) / 10
        : 0;
    const bestScorePercentage =
      totalAttempts > 0
        ? Math.max(...attempts.map((a) => a.percentage))
        : 0;

    return {
      totalExams: allIndexedExams.length,
      presetExamsCount: EXAMS_DATA.length,
      directoryCount: EXAM_DIRECTORY.length,
      customExamsCount: customExams.length,
      totalAttempts,
      uniqueExamsAttempted,
      averageAccuracy,
      bestScorePercentage,
    };
  }, [attempts, allIndexedExams.length, customExams.length]);

  const value = {
    categories: CATEGORIES,
    exams: featuredExams,
    allIndexedExams,
    presetExams: EXAMS_DATA,
    directoryExams: EXAM_DIRECTORY,
    customExams,
    attempts,
    addCustomExam,
    updateCustomExam,
    removeCustomExam,
    recordAttempt,
    clearHistory,
    getExamById,
    getAttemptById,
    getExamAttempts,
    getSeenQuestionIdsForExam,
    getBestResultForExam,
    dashboardStats,
  };

  return <ExamContext.Provider value={value}>{children}</ExamContext.Provider>;
}
