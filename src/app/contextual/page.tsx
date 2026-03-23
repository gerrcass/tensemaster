'use client';

import { useState, useEffect } from 'react';
import { contextualQuestions } from '@/data/contextual';
import { useProgress } from '@/hooks/useProgress';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, CheckCircle2, XCircle, RotateCcw, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

export default function ContextualPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [shuffledQuestions, setShuffledQuestions] = useState(contextualQuestions);
  const { addScore, incrementStreak, resetStreak, markComplete } = useProgress();

  useEffect(() => {
    const shuffled = [...contextualQuestions].sort(() => Math.random() - 0.5);
    setShuffledQuestions(shuffled);
  }, []);

  const currentQuestion = shuffledQuestions[currentIndex];
  const progress = ((currentIndex) / shuffledQuestions.length) * 100;

  const handleAnswer = (answer: string) => {
    if (isAnswered) return;
    
    setSelectedAnswer(answer);
    setIsAnswered(true);

    const isCorrect = answer === currentQuestion.correctAnswer;
    
    if (isCorrect) {
      setScore(prev => prev + 10);
      addScore(10);
      incrementStreak();
      toast.success('Correct!', {
        description: currentQuestion.explanation,
        icon: <CheckCircle2 className="h-4 w-4 text-green-500" />,
      });
    } else {
      resetStreak();
      toast.error(`Incorrect. The answer is "${currentQuestion.correctAnswer}"`, {
        description: currentQuestion.explanation,
        icon: <XCircle className="h-4 w-4 text-red-500" />,
      });
    }
  };

  const handleNext = () => {
    if (currentIndex < shuffledQuestions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      markComplete('contextual');
      toast.success('Exercise Complete!', {
        description: `You scored ${score} points!`,
      });
    }
  };

  const handleRestart = () => {
    const shuffled = [...contextualQuestions].sort(() => Math.random() - 0.5);
    setShuffledQuestions(shuffled);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-rose-500/10 flex items-center justify-center">
              <Lightbulb className="w-6 h-6 text-rose-500" />
            </div>
            <div>
              <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
                Contextual Logic
              </h1>
              <p className="text-muted-foreground text-sm">Predict the future using the right tense</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="text-primary border-primary">
              Score: {score}
            </Badge>
            <Button variant="outline" size="sm" onClick={handleRestart}>
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <Progress value={progress} className="mb-8 h-2" />

        <Card className="bg-card/50 backdrop-blur border-border">
          <CardHeader>
            <div className="flex items-center justify-between">
              <Badge variant="secondary" className="text-xs">
                Question {currentIndex + 1} of {shuffledQuestions.length}
              </Badge>
              <Badge variant="outline" className="text-primary border-primary">
                +10 points
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-4 rounded-lg bg-secondary/50 border border-border">
              <div className="flex items-start gap-2">
                <Lightbulb className="w-5 h-5 text-yellow-500 mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Scenario</p>
                  <p className="text-foreground">{currentQuestion?.scenario}</p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-lg font-medium">
                {currentQuestion?.sentence.split('___').map((part, i, arr) => (
                  <span key={i}>
                    {part}
                    {i < arr.length - 1 && (
                      <span className="mx-1 px-2 py-1 bg-primary/20 text-primary rounded font-mono">
                        ___
                      </span>
                    )}
                  </span>
                ))}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {currentQuestion?.options.map((option) => {
                const isSelected = selectedAnswer === option;
                const isCorrect = option === currentQuestion.correctAnswer;
                let buttonVariant: 'default' | 'outline' | 'secondary' = 'outline';
                let buttonClass = '';

                if (isAnswered) {
                  if (isCorrect) {
                    buttonVariant = 'default';
                    buttonClass = 'bg-green-500 hover:bg-green-600 border-green-500';
                  } else if (isSelected && !isCorrect) {
                    buttonVariant = 'default';
                    buttonClass = 'bg-red-500 hover:bg-red-600 border-red-500 animate-shake';
                  }
                } else if (isSelected) {
                  buttonVariant = 'default';
                  buttonClass = 'bg-primary hover:bg-primary/90';
                }

                return (
                  <Button
                    key={option}
                    variant={buttonVariant}
                    onClick={() => handleAnswer(option)}
                    disabled={isAnswered}
                    className={`h-auto py-4 px-4 justify-start text-left whitespace-normal font-mono ${buttonClass}`}
                  >
                    {option}
                  </Button>
                );
              })}
            </div>

            {isAnswered && (
              <div className={`p-4 rounded-lg border animate-scale-in ${
                selectedAnswer === currentQuestion?.correctAnswer
                  ? 'bg-green-500/10 border-green-500/30'
                  : 'bg-red-500/10 border-red-500/30'
              }`}>
                <div className="flex items-start gap-2">
                  {selectedAnswer === currentQuestion?.correctAnswer ? (
                    <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-500 mt-0.5" />
                  )}
                  <div>
                    <p className="font-medium">
                      {selectedAnswer === currentQuestion?.correctAnswer ? 'Correct!' : 'Incorrect'}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {currentQuestion?.explanation}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {isAnswered && (
              <Button
                onClick={handleNext}
                className="w-full bg-primary hover:bg-primary/90"
              >
                {currentIndex < shuffledQuestions.length - 1 ? 'Next Question' : 'Finish'}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
