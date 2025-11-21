import { useState } from 'react';
import { useAsyncStorage } from '@shopify/shop-minis-react';

/**
 * Custom hook za upravljanje quiz flow-om
 * Koristi Shop Minis SDK storage za čuvanje progresa
 */

export interface QuizState {
  currentStep: 'intro' | 'quiz' | 'results';
  answers: Record<string, any>;
  completedAt?: Date;
}

const STORAGE_KEY = 'quiz_progress';

export const useQuizFlow = () => {
  const [quizState, setQuizState] = useState<QuizState>({
    currentStep: 'intro',
    answers: {}
  });

  // Koristi Shop Minis async storage za persistenciju
  const storage = useAsyncStorage();

  // Učitaj prethodni progres
  const loadProgress = async () => {
    try {
      const saved = await storage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setQuizState(parsed);
      }
    } catch (error) {
      console.error('Error loading quiz progress:', error);
    }
  };

  // Sačuvaj progres
  const saveProgress = async (state: QuizState) => {
    try {
      await storage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error('Error saving quiz progress:', error);
    }
  };

  // Započni quiz
  const startQuiz = () => {
    const newState: QuizState = {
      currentStep: 'quiz',
      answers: {}
    };
    setQuizState(newState);
    saveProgress(newState);
  };

  // Završi quiz sa odgovorima
  const completeQuiz = (answers: Record<string, any>) => {
    const newState: QuizState = {
      currentStep: 'results',
      answers,
      completedAt: new Date()
    };
    setQuizState(newState);
    saveProgress(newState);
  };

  // Resetuj quiz
  const resetQuiz = () => {
    const newState: QuizState = {
      currentStep: 'intro',
      answers: {}
    };
    setQuizState(newState);
    storage.removeItem(STORAGE_KEY);
  };

  // Nastavi sa prethodnih rezultata
  const continueToResults = () => {
    setQuizState(prev => ({
      ...prev,
      currentStep: 'results'
    }));
  };

  return {
    quizState,
    startQuiz,
    completeQuiz,
    resetQuiz,
    continueToResults,
    loadProgress
  };
};