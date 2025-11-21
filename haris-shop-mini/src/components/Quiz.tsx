import React, { useState, useCallback, useMemo } from 'react';
import { Button, Card } from '@shopify/shop-minis-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface QuizQuestion {
  id: string;
  type: 'multiple-choice' | 'slider' | 'image-selection';
  question: string;
  description: string;
  options?: Array<{
    value: string;
    label: string;
    icon?: React.ReactNode;
    image?: string;
  }>;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  defaultValue?: number;
}

interface QuizProps {
  onComplete: (answers: Record<string, any>) => void;
  customQuestions?: QuizQuestion[]; // Opciona pitanja iz Merchant Dashboard-a
}

const QuizComponent: React.FC<QuizProps> = ({ onComplete, customQuestions }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});

  // Default pitanja koja se koriste ako merchant nije definisao custom pitanja
  const defaultQuestions: QuizQuestion[] = [
    {
      id: 'style',
      type: 'multiple-choice',
      question: 'Kakav stil preferirate?',
      description: 'Odaberite stil koji najbolje opisuje vašu ličnost',
      options: [
        { value: 'casual', label: 'Casual & Comfortable' },
        { value: 'formal', label: 'Formal & Professional' },
        { value: 'sporty', label: 'Sporty & Active' },
        { value: 'trendy', label: 'Trendy & Fashion-forward' }
      ]
    },
    {
      id: 'budget',
      type: 'slider',
      question: 'Koji je vaš budžet?',
      description: 'Pomjerajte slider da odaberete željeni opseg cijena',
      min: 0,
      max: 500,
      step: 10,
      unit: '$',
      defaultValue: 100
    },
    {
      id: 'occasion',
      type: 'image-selection',
      question: 'Za koju priliku kupujete?',
      description: 'Odaberite sliku koja najbolje predstavlja priliku',
      options: [
        {
          value: 'everyday',
          label: 'Svakodnevno',
          image: 'https://via.placeholder.com/200x200/4A90E2/FFFFFF?text=Everyday'
        },
        {
          value: 'work',
          label: 'Posao',
          image: 'https://via.placeholder.com/200x200/6B8E23/FFFFFF?text=Work'
        },
        {
          value: 'party',
          label: 'Zabava',
          image: 'https://via.placeholder.com/200x200/E74C3C/FFFFFF?text=Party'
        },
        {
          value: 'sport',
          label: 'Sport',
          image: 'https://via.placeholder.com/200x200/F39C12/FFFFFF?text=Sport'
        }
      ]
    },
    {
      id: 'size',
      type: 'multiple-choice',
      question: 'Koja je vaša veličina?',
      description: 'Odaberite vašu uobičajenu veličinu odjeće',
      options: [
        { value: 'xs', label: 'XS' },
        { value: 's', label: 'S' },
        { value: 'm', label: 'M' },
        { value: 'l', label: 'L' },
        { value: 'xl', label: 'XL' },
        { value: 'xxl', label: 'XXL' }
      ]
    },
    {
      id: 'color',
      type: 'image-selection',
      question: 'Koje boje preferirate?',
      description: 'Odaberite paletu boja koja vam se najviše sviđa',
      options: [
        {
          value: 'neutral',
          label: 'Neutralne',
          image: 'https://via.placeholder.com/200x200/808080/FFFFFF?text=Neutral'
        },
        {
          value: 'bright',
          label: 'Jarke',
          image: 'https://via.placeholder.com/200x200/FF69B4/FFFFFF?text=Bright'
        },
        {
          value: 'dark',
          label: 'Tamne',
          image: 'https://via.placeholder.com/200x200/2C3E50/FFFFFF?text=Dark'
        },
        {
          value: 'pastel',
          label: 'Pastelne',
          image: 'https://via.placeholder.com/200x200/FFE4E1/000000?text=Pastel'
        }
      ]
    },
    {
      id: 'material',
      type: 'multiple-choice',
      question: 'Koji materijal preferirate?',
      description: 'Odaberite materijal koji vam najviše odgovara',
      options: [
        { value: 'cotton', label: 'Pamuk - Prirodan i udoban' },
        { value: 'synthetic', label: 'Sintetika - Izdržljiv i lagan' },
        { value: 'wool', label: 'Vuna - Topao i kvalitetan' },
        { value: 'mixed', label: 'Kombinacija - Najbolje od svega' }
      ]
    }
  ];

  // Koristi custom pitanja ako su proslijeđena, inače koristi default
  const questions = useMemo(() =>
    customQuestions && customQuestions.length > 0 ? customQuestions : defaultQuestions,
    [customQuestions]
  );

  const currentQuestion = questions[currentStep];
  const progress = ((currentStep + 1) / questions.length) * 100;

  const handleAnswer = useCallback((value: any) => {
    const newAnswers = { ...answers, [currentQuestion.id]: value };
    setAnswers(newAnswers);

    if (currentStep < questions.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      // Quiz završen, proslijedi odgovore parent komponenti
      onComplete(newAnswers);
    }
  }, [answers, currentQuestion?.id, currentStep, questions.length, onComplete]);

  const handleBack = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  }, [currentStep]);

  const renderQuestionContent = () => {
    switch (currentQuestion.type) {
      case 'multiple-choice':
        return (
          <div className="grid grid-cols-1 gap-3">
            {currentQuestion.options?.map(option => (
              <Button
                key={option.value}
                variant={answers[currentQuestion.id] === option.value ? 'default' : 'secondary'}
                onClick={() => handleAnswer(option.value)}
                className="w-full min-h-[48px] justify-start"
              >
                <span className="text-left">{option.label}</span>
              </Button>
            ))}
          </div>
        );

      case 'slider':
        const sliderValue = answers[currentQuestion.id] || currentQuestion.defaultValue || 0;
        return (
          <div className="space-y-6">
            <div className="text-center">
              <span className="text-3xl font-bold">
                {currentQuestion.unit}{sliderValue}
              </span>
            </div>
            <div className="px-4">
              <input
                type="range"
                min={currentQuestion.min}
                max={currentQuestion.max}
                step={currentQuestion.step}
                value={sliderValue}
                onChange={(e) => setAnswers({ ...answers, [currentQuestion.id]: parseInt(e.target.value) })}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${((sliderValue - (currentQuestion.min || 0)) / ((currentQuestion.max || 100) - (currentQuestion.min || 0))) * 100}%, #e5e7eb ${((sliderValue - (currentQuestion.min || 0)) / ((currentQuestion.max || 100) - (currentQuestion.min || 0))) * 100}%, #e5e7eb 100%)`
                }}
              />
              <div className="flex justify-between text-sm text-gray-600 mt-2">
                <span>{currentQuestion.unit}{currentQuestion.min}</span>
                <span>{currentQuestion.unit}{currentQuestion.max}</span>
              </div>
            </div>
            <Button
              variant="default"
              onClick={() => handleAnswer(sliderValue)}
              className="w-full min-h-[48px]"
            >
              Nastavi
            </Button>
          </div>
        );

      case 'image-selection':
        return (
          <div className="grid grid-cols-2 gap-3">
            {currentQuestion.options?.map(option => (
              <button
                key={option.value}
                className={`relative rounded-lg overflow-hidden border-2 transition-all ${
                  answers[currentQuestion.id] === option.value
                    ? 'border-blue-500 ring-2 ring-blue-500 ring-opacity-50'
                    : 'border-gray-200'
                }`}
                onClick={() => handleAnswer(option.value)}
              >
                <img
                  src={option.image}
                  alt={option.label}
                  className="w-full h-32 object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white p-2">
                  <span className="text-sm font-medium">{option.label}</span>
                </div>
                {answers[currentQuestion.id] === option.value && (
                  <div className="absolute top-2 right-2 bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center">
                    ✓
                  </div>
                )}
              </button>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Progress bar */}
      <div className="sticky top-0 bg-white shadow-sm z-10">
        <div className="h-1 bg-gray-200">
          <div
            className="h-full bg-blue-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between p-4">
          <button
            className={`p-2 ${currentStep === 0 ? 'opacity-50' : ''}`}
            onClick={handleBack}
            disabled={currentStep === 0}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <span className="text-sm font-medium text-gray-600">
            Pitanje {currentStep + 1} od {questions.length}
          </span>
          <button
            className="text-sm text-gray-500"
            onClick={() => handleAnswer(null)}
          >
            Preskoči
          </button>
        </div>
      </div>

      {/* Question content */}
      <div className="p-4 pb-20">
        <Card className="bg-white">
          <div className="p-6">
            <h2 className="text-xl font-bold mb-2">{currentQuestion.question}</h2>
            <p className="text-gray-600 text-sm mb-6">{currentQuestion.description}</p>

            {renderQuestionContent()}
          </div>
        </Card>
      </div>
    </div>
  );
};

export const Quiz = React.memo(QuizComponent);