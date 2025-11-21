import { useEffect, useState, useRef, useCallback } from 'react';
import { MinisRouter, useNavigateWithTransition, Button } from '@shopify/shop-minis-react';
import { Routes, Route } from 'react-router';
import { useQuizFlow } from './hooks/useQuizFlow';
import { IntroPage } from './pages/IntroPage';
import { Quiz } from './components/Quiz';
import { Results } from './components/Results';
import { MerchantDashboard } from './components/MerchantDashboard';
import { ToggleLeft, ToggleRight, ShoppingBag, Store } from 'lucide-react';

/**
 * Glavna aplikacija za AI Product Recommendation Quiz
 *
 * NAPOMENE ZA INTEGRACIJU:
 * 1. Za promjenu pitanja - editujte questions array u components/Quiz.tsx ili koristite Merchant Dashboard
 * 2. Za promjenu AI logike - editujte services/AIService.ts
 * 3. Za Shopify API integraciju - zamijenite mock podatke u AIService.ts
 * 4. Za dodatne dozvole - ažurirajte manifest.json
 *
 * TESTIRANJE:
 * - Koristite toggle dugme u gornjem desnom uglu za prebacivanje između Merchant i Customer view-a
 * - Merchant view omogućava editovanje pitanja
 * - Customer view prikazuje kviz za kupce
 */

// Mock pitanja koja se mogu editovati kroz Merchant Dashboard
const DEFAULT_QUESTIONS = [
  {
    id: 'q1',
    type: 'multiple-choice' as const,
    question: 'Kakav stil preferirate?',
    description: 'Odaberite stil koji najbolje opisuje vašu ličnost',
    options: [
      { value: 'casual', label: 'Casual & Comfortable' },
      { value: 'formal', label: 'Formal & Professional' },
      { value: 'sporty', label: 'Sporty & Active' }
    ]
  },
  {
    id: 'q2',
    type: 'slider' as const,
    question: 'Koji je vaš budžet?',
    description: 'Pomjerajte slider da odaberete željeni opseg cijena',
    min: 0,
    max: 500,
    step: 10,
    unit: '$',
    defaultValue: 100
  }
];

// Komponenta koja upravlja rutama i view switch logikom
function QuizApp() {
  const navigate = useNavigateWithTransition();
  const { quizState, startQuiz, completeQuiz, resetQuiz, loadProgress } = useQuizFlow();

  // State za merchant/customer view (TRUE = merchant, FALSE = customer)
  const [isMerchantView, setIsMerchantView] = useState(false);

  // State za pitanja koja mogu biti editovana kroz Merchant Dashboard
  const [quizQuestions, setQuizQuestions] = useState(DEFAULT_QUESTIONS);

  // Učitaj prethodni progres pri mount-u
  useEffect(() => {
    loadProgress();

    // TODO: Za produkciju, učitati pitanja iz Shopify Metafields ili backend API
    // const loadQuestions = async () => {
    //   const response = await fetch('/api/quiz-questions');
    //   const data = await response.json();
    //   setQuizQuestions(data);
    // };
    // loadQuestions();
  }, [loadProgress]);

  // Navigacija na osnovu stanja (samo za customer view)
  // Koristimo useRef da pratimo prethodnu vrijednost i izbegnemo nepotrebne navigacije
  const prevStep = useRef(quizState.currentStep);
  const prevMerchantView = useRef(isMerchantView);

  useEffect(() => {
    // Navigiraj samo ako se step stvarno promijenio i nismo u merchant view
    if (!isMerchantView && (prevStep.current !== quizState.currentStep || prevMerchantView.current !== isMerchantView)) {
      switch (quizState.currentStep) {
        case 'intro':
          if (window.location.pathname !== '/') {
            navigate('/');
          }
          break;
        case 'quiz':
          if (window.location.pathname !== '/quiz') {
            navigate('/quiz');
          }
          break;
        case 'results':
          if (window.location.pathname !== '/results') {
            navigate('/results');
          }
          break;
      }
    }
    prevStep.current = quizState.currentStep;
    prevMerchantView.current = isMerchantView;
  }, [quizState.currentStep, navigate, isMerchantView]);

  const handleStartQuiz = useCallback(() => {
    startQuiz();
  }, [startQuiz]);

  const handleQuizComplete = useCallback((answers: Record<string, any>) => {
    completeQuiz(answers);
  }, [completeQuiz]);

  const handleStartOver = useCallback(() => {
    resetQuiz();
  }, [resetQuiz]);

  // Handler za ažuriranje pitanja iz Merchant Dashboard
  const handleQuestionsUpdate = useCallback((newQuestions: any[]) => {
    setQuizQuestions(newQuestions);

    // TODO: Za produkciju, sačuvati promjene u backend
    // const saveQuestions = async () => {
    //   await fetch('/api/quiz-questions', {
    //     method: 'POST',
    //     body: JSON.stringify(newQuestions)
    //   });
    // };
    // saveQuestions();

    console.log('Pitanja ažurirana:', newQuestions);
  }, []);

  // Toggle između view-ova
  const toggleView = useCallback(() => {
    setIsMerchantView(prev => !prev);
    if (isMerchantView) {
      // Vraćamo se na customer view - resetuj na intro
      resetQuiz();
    }
  }, [isMerchantView, resetQuiz]);

  return (
    <>
      {/* View Toggle Button - SAMO ZA DEVELOPMENT/TESTIRANJE */}
      <div className="fixed top-4 right-4 z-50">
        <Button
          variant={isMerchantView ? "default" : "secondary"}
          onClick={toggleView}
          className="flex items-center gap-2 shadow-lg"
        >
          {isMerchantView ? (
            <>
              <Store className="w-4 h-4" />
              <span className="hidden sm:inline">Merchant</span>
              <ToggleRight className="w-5 h-5" />
            </>
          ) : (
            <>
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Customer</span>
              <ToggleLeft className="w-5 h-5" />
            </>
          )}
        </Button>
      </div>

      {/* Prikaz odgovarajućeg view-a */}
      {isMerchantView ? (
        // MERCHANT VIEW
        <MerchantDashboard
          questions={quizQuestions}
          onQuestionsUpdate={handleQuestionsUpdate}
          onViewSwitch={toggleView}
        />
      ) : (
        // CUSTOMER VIEW
        <Routes>
          <Route
            path="/"
            element={<IntroPage onStart={handleStartQuiz} />}
          />
          <Route
            path="/quiz"
            element={
              <Quiz
                onComplete={handleQuizComplete}
                // Proslijedi editovana pitanja iz Merchant Dashboard
                customQuestions={quizQuestions}
              />
            }
          />
          <Route
            path="/results"
            element={
              <Results
                answers={quizState.answers}
                onStartOver={handleStartOver}
              />
            }
          />
        </Routes>
      )}
    </>
  );
}

// Glavna App komponenta sa MinisRouter
export function App() {
  return (
    <MinisRouter viewTransitions>
      <QuizApp />
    </MinisRouter>
  );
}