'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { tenses, TenseInfo } from '@/data/tenses';
import { irregularVerbs } from '@/data/verbs';
import { useProgress } from '@/hooks/useProgress';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { 
  ArrowLeft, 
  BookOpen, 
  Pencil, 
  ListChecks, 
  FileText,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Lightbulb,
  Sparkles
} from 'lucide-react';
import { toast } from 'sonner';

interface ExerciseQuestion {
  id: string;
  sentence: string;
  correctAnswer: string;
  options: string[];
  hint?: string;
}

function generateExercises(tense: TenseInfo): { fillInBlanks: ExerciseQuestion[]; multipleChoice: ExerciseQuestion[] } {
  const verbs = irregularVerbs.slice(0, 20);
  
  const fillInBlanks: ExerciseQuestion[] = verbs.slice(0, 10).map((verb, i) => {
    let answer = verb.base;
    let hint = verb.base;
    
    switch (tense.id) {
      case 'simple-present':
        answer = i < 3 ? verb.base + 's' : verb.base;
        hint = verb.base + ' (s/es)';
        break;
      case 'present-continuous':
        answer = 'is ' + verb.base + 'ing';
        hint = verb.base + 'ing';
        break;
      case 'simple-past':
        answer = verb.past.split('/')[0];
        hint = verb.past;
        break;
      case 'present-perfect':
        answer = 'has ' + verb.pastParticiple.split('/')[0];
        hint = verb.pastParticiple;
        break;
      case 'past-continuous':
        answer = 'was ' + verb.base + 'ing';
        hint = verb.base + 'ing';
        break;
      case 'past-perfect':
        answer = 'had ' + verb.pastParticiple.split('/')[0];
        hint = verb.pastParticiple;
        break;
      case 'simple-future':
        answer = 'will ' + verb.base;
        hint = verb.base;
        break;
      case 'future-continuous':
        answer = 'will be ' + verb.base + 'ing';
        hint = verb.base + 'ing';
        break;
      case 'future-perfect':
        answer = 'will have ' + verb.pastParticiple.split('/')[0];
        hint = verb.pastParticiple;
        break;
      default:
        answer = verb.base;
    }
    
    return {
      id: `fb-${i}`,
      sentence: `I ___ ${verb.base} English every day.`,
      correctAnswer: answer,
      options: [answer, verb.base + 'ed', verb.base + 'ing', 'will ' + verb.base],
      hint,
    };
  });

  const multipleChoice: ExerciseQuestion[] = tense.timeMarkers.slice(0, 8).map((marker, i) => {
    const correctIdx = i % 4;
    const options = [
      { text: marker, correct: correctIdx === 0 },
      { text: 'yesterday', correct: correctIdx !== 0 },
      { text: 'tomorrow', correct: false },
      { text: 'every day', correct: false },
    ].sort(() => Math.random() - 0.5);
    
    return {
      id: `mc-${i}`,
      sentence: `Which time marker is commonly used with ${tense.name}?`,
      correctAnswer: options.find(o => o.correct)!.text,
      options: options.map(o => o.text),
      hint: marker,
    };
  });

  return { fillInBlanks, multipleChoice };
}

function generateNarrative(tense: TenseInfo): ExerciseQuestion[] {
  const baseVerbs = ['walk', 'see', 'hear', 'meet', 'talk', 'work', 'study', 'sleep'];
  
  const stories = [
    'Yesterday, I ___ down the street when I ___ a strange noise.',
    'While I ___ in the park, I ___ my old friend.',
    'By the time I ___ home, dinner ___ already ___.',
  ];
  
  return stories.map((story, i) => {
    const parts = story.split('___');
    let answer = baseVerbs[i];
    let hint = baseVerbs[i];
    let options = [baseVerbs[i], baseVerbs[i] + 'ed', 'was ' + baseVerbs[i] + 'ing', 'have ' + baseVerbs[i]];
    
    switch (tense.category) {
      case 'past':
        answer = baseVerbs[i] + 'ed';
        options = [baseVerbs[i] + 'ed', baseVerbs[i], 'was ' + baseVerbs[i] + 'ing', 'is ' + baseVerbs[i] + 'ing'];
        hint = baseVerbs[i] + ' (past)';
        break;
      case 'present':
        answer = baseVerbs[i];
        options = [baseVerbs[i], baseVerbs[i] + 's', baseVerbs[i] + 'ed', 'am ' + baseVerbs[i] + 'ing'];
        hint = baseVerbs[i] + ' (base)';
        break;
      case 'future':
        answer = 'will ' + baseVerbs[i];
        options = ['will ' + baseVerbs[i], baseVerbs[i], baseVerbs[i] + 'ed', 'am ' + baseVerbs[i] + 'ing'];
        hint = baseVerbs[i] + ' (future)';
        break;
    }
    
    return {
      id: `narr-${i}`,
      sentence: story,
      correctAnswer: answer,
      options: options.sort(() => Math.random() - 0.5),
      hint,
    };
  });
}

export default function TensePage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const tense = tenses.find(t => t.id === slug);
  
  const [exercises, setExercises] = useState<{ fillInBlanks: ExerciseQuestion[]; multipleChoice: ExerciseQuestion[]; narrative: ExerciseQuestion[] } | null>(null);
  const [currentFillIndex, setCurrentFillIndex] = useState(0);
  const [currentMCIndex, setCurrentMCIndex] = useState(0);
  const [currentNarrIndex, setCurrentNarrIndex] = useState(0);
  const [fillAnswer, setFillAnswer] = useState('');
  const [fillAnswered, setFillAnswered] = useState(false);
  const [mcAnswer, setMcAnswer] = useState<string | null>(null);
  const [mcAnswered, setMcAnswered] = useState(false);
  const [narrAnswer, setNarrAnswer] = useState<string | null>(null);
  const [narrAnswered, setNarrAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [activeTab, setActiveTab] = useState('theory');
  
  const { addScore, incrementStreak, resetStreak } = useProgress();

  useEffect(() => {
    if (tense) {
      const { fillInBlanks, multipleChoice } = generateExercises(tense);
      const narrative = generateNarrative(tense);
      setExercises({ fillInBlanks, multipleChoice, narrative });
    }
  }, [tense]);

  if (!tense) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Tense not found</h1>
          <Button onClick={() => router.push('/')}>Go Home</Button>
        </div>
      </div>
    );
  }

  const getCategoryColor = () => {
    switch (tense.category) {
      case 'present': return 'text-cyan-400 border-cyan-400/30';
      case 'past': return 'text-orange-500 border-orange-500/30';
      case 'future': return 'text-rose-500 border-rose-500/30';
    }
  };

  const handleFillSubmit = () => {
    if (!exercises || fillAnswered) return;
    
    const current = exercises.fillInBlanks[currentFillIndex];
    const isCorrect = fillAnswer.toLowerCase().trim() === current.correctAnswer.toLowerCase().trim();
    
    setFillAnswered(true);
    
    if (isCorrect) {
      setScore(s => s + 10);
      addScore(10);
      incrementStreak();
      toast.success('Correct!', { icon: <CheckCircle2 className="h-4 w-4 text-green-500" /> });
    } else {
      resetStreak();
      toast.error(`Incorrect. Answer: ${current.correctAnswer}`, { icon: <XCircle className="h-4 w-4 text-red-500" /> });
    }
  };

  const handleFillNext = () => {
    if (!exercises) return;
    if (currentFillIndex < exercises.fillInBlanks.length - 1) {
      setCurrentFillIndex(i => i + 1);
      setFillAnswer('');
      setFillAnswered(false);
    }
  };

  const handleMCSelect = (answer: string) => {
    if (!exercises || mcAnswered) return;
    
    setMcAnswer(answer);
    setMcAnswered(true);
    
    const current = exercises.multipleChoice[currentMCIndex];
    const isCorrect = answer === current.correctAnswer;
    
    if (isCorrect) {
      setScore(s => s + 10);
      addScore(10);
      incrementStreak();
      toast.success('Correct!', { icon: <CheckCircle2 className="h-4 w-4 text-green-500" /> });
    } else {
      resetStreak();
      toast.error(`Incorrect. Answer: ${current.correctAnswer}`, { icon: <XCircle className="h-4 w-4 text-red-500" /> });
    }
  };

  const handleMCNext = () => {
    if (!exercises) return;
    if (currentMCIndex < exercises.multipleChoice.length - 1) {
      setCurrentMCIndex(i => i + 1);
      setMcAnswer(null);
      setMcAnswered(false);
    }
  };

  const handleNarrSelect = (answer: string) => {
    if (!exercises || narrAnswered) return;
    
    setNarrAnswer(answer);
    setNarrAnswered(true);
    
    const current = exercises.narrative[currentNarrIndex];
    const isCorrect = answer === current.correctAnswer;
    
    if (isCorrect) {
      setScore(s => s + 10);
      addScore(10);
      incrementStreak();
      toast.success('Correct!', { icon: <CheckCircle2 className="h-4 w-4 text-green-500" /> });
    } else {
      resetStreak();
      toast.error(`Incorrect. Answer: ${current.correctAnswer}`, { icon: <XCircle className="h-4 w-4 text-red-500" /> });
    }
  };

  const handleNarrNext = () => {
    if (!exercises) return;
    if (currentNarrIndex < exercises.narrative.length - 1) {
      setCurrentNarrIndex(i => i + 1);
      setNarrAnswer(null);
      setNarrAnswered(false);
    }
  };

  const handleRestart = () => {
    if (tense) {
      const { fillInBlanks, multipleChoice } = generateExercises(tense);
      const narrative = generateNarrative(tense);
      setExercises({ fillInBlanks, multipleChoice, narrative });
    }
    setCurrentFillIndex(0);
    setCurrentMCIndex(0);
    setCurrentNarrIndex(0);
    setFillAnswer('');
    setFillAnswered(false);
    setMcAnswer(null);
    setMcAnswered(false);
    setNarrAnswer(null);
    setNarrAnswered(false);
    setScore(0);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <Button variant="ghost" onClick={() => router.push('/')} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Tenses
        </Button>

        <div className="flex items-center justify-between mb-6">
          <div>
            <Badge variant="outline" className={`mb-2 ${getCategoryColor()}`}>
              {tense.category.charAt(0).toUpperCase() + tense.category.slice(1)} Tense
            </Badge>
            <h1 className="text-3xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
              {tense.name}
            </h1>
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

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-4 w-full mb-6">
            <TabsTrigger value="theory" className="gap-2">
              <BookOpen className="w-4 h-4" />
              Theory
            </TabsTrigger>
            <TabsTrigger value="fill" className="gap-2">
              <Pencil className="w-4 h-4" />
              Fill in Blanks
            </TabsTrigger>
            <TabsTrigger value="choice" className="gap-2">
              <ListChecks className="w-4 h-4" />
              Multiple Choice
            </TabsTrigger>
            <TabsTrigger value="narrative" className="gap-2">
              <FileText className="w-4 h-4" />
              Narrative
            </TabsTrigger>
          </TabsList>

          <TabsContent value="theory">
            <Card className="bg-card/50 backdrop-blur border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  How to Form
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                  <p className="font-mono text-lg text-primary">{tense.formula}</p>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">When to Use</h3>
                  <ul className="space-y-2">
                    {tense.usage.map((use, i) => (
                      <li key={i} className="flex items-start gap-2 text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        {use}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Time Markers</h3>
                  <div className="flex flex-wrap gap-2">
                    {tense.timeMarkers.map((marker, i) => (
                      <Badge key={i} variant="secondary">{marker}</Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Examples</h3>
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                      <span className="text-green-400 text-sm">Positive:</span>
                      <p className="font-mono">{tense.examples.positive}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                      <span className="text-red-400 text-sm">Negative:</span>
                      <p className="font-mono">{tense.examples.negative}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                      <span className="text-cyan-400 text-sm">Question:</span>
                      <p className="font-mono">{tense.examples.question}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="fill">
            {exercises && (
              <Card className="bg-card/50 backdrop-blur border-border">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Fill in the Blanks</CardTitle>
                    <Badge variant="secondary">
                      {currentFillIndex + 1} / {exercises.fillInBlanks.length}
                    </Badge>
                  </div>
                  <CardDescription>
                    Complete the sentence using the correct form
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                    <div className="flex items-center gap-2 mb-2">
                      <Lightbulb className="w-4 h-4 text-yellow-500" />
                      <span className="text-sm text-yellow-500">Hint: {exercises.fillInBlanks[currentFillIndex].hint}</span>
                    </div>
                    <p className="text-lg">{exercises.fillInBlanks[currentFillIndex].sentence}</p>
                  </div>

                  <div className="flex gap-2">
                    <Input
                      placeholder="Type your answer..."
                      value={fillAnswer}
                      onChange={(e) => setFillAnswer(e.target.value)}
                      disabled={fillAnswered}
                      className="font-mono"
                      onKeyDown={(e) => e.key === 'Enter' && !fillAnswered && handleFillSubmit()}
                    />
                    <Button onClick={handleFillSubmit} disabled={fillAnswered}>
                      Check
                    </Button>
                  </div>

                  {fillAnswered && (
                    <div className="flex items-center justify-between">
                      <div className={`p-3 rounded-lg ${
                        fillAnswer.toLowerCase().trim() === exercises.fillInBlanks[currentFillIndex].correctAnswer.toLowerCase().trim()
                          ? 'bg-green-500/10 border-green-500/30'
                          : 'bg-red-500/10 border-red-500/30'
                      }`}>
                        {fillAnswer.toLowerCase().trim() === exercises.fillInBlanks[currentFillIndex].correctAnswer.toLowerCase().trim() ? (
                          <CheckCircle2 className="w-5 h-5 text-green-500" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-500" />
                        )}
                        <span className="ml-2">Correct answer: {exercises.fillInBlanks[currentFillIndex].correctAnswer}</span>
                      </div>
                      <Button onClick={handleFillNext}>
                        Next
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="choice">
            {exercises && (
              <Card className="bg-card/50 backdrop-blur border-border">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Multiple Choice</CardTitle>
                    <Badge variant="secondary">
                      {currentMCIndex + 1} / {exercises.multipleChoice.length}
                    </Badge>
                  </div>
                  <CardDescription>
                    Choose the correct time marker
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                    <p className="text-lg">{exercises.multipleChoice[currentMCIndex].sentence}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {exercises.multipleChoice[currentMCIndex].options.map((option) => {
                      const isSelected = mcAnswer === option;
                      const isCorrect = option === exercises.multipleChoice[currentMCIndex].correctAnswer;
                      let buttonVariant: 'default' | 'outline' = 'outline';
                      let buttonClass = '';

                      if (mcAnswered) {
                        if (isCorrect) {
                          buttonVariant = 'default';
                          buttonClass = 'bg-green-500 hover:bg-green-600 border-green-500';
                        } else if (isSelected && !isCorrect) {
                          buttonVariant = 'default';
                          buttonClass = 'bg-red-500 hover:bg-red-600 border-red-500';
                        }
                      }

                      return (
                        <Button
                          key={option}
                          variant={buttonVariant}
                          onClick={() => handleMCSelect(option)}
                          disabled={mcAnswered}
                          className={buttonClass}
                        >
                          {option}
                        </Button>
                      );
                    })}
                  </div>

                  {mcAnswered && (
                    <Button onClick={handleMCNext} className="w-full">
                      Next Question
                    </Button>
                  )}
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="narrative">
            {exercises && (
              <Card className="bg-card/50 backdrop-blur border-border">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Narrative Practice</CardTitle>
                    <Badge variant="secondary">
                      {currentNarrIndex + 1} / {exercises.narrative.length}
                    </Badge>
                  </div>
                  <CardDescription>
                    Complete the story with the correct tense form
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                    <div className="flex items-center gap-2 mb-2">
                      <Lightbulb className="w-4 h-4 text-yellow-500" />
                      <span className="text-sm text-yellow-500">Hint: {exercises.narrative[currentNarrIndex].hint}</span>
                    </div>
                    <p className="text-lg">{exercises.narrative[currentNarrIndex].sentence}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {exercises.narrative[currentNarrIndex].options.map((option) => {
                      const isSelected = narrAnswer === option;
                      const isCorrect = option === exercises.narrative[currentNarrIndex].correctAnswer;
                      let buttonVariant: 'default' | 'outline' = 'outline';
                      let buttonClass = '';

                      if (narrAnswered) {
                        if (isCorrect) {
                          buttonVariant = 'default';
                          buttonClass = 'bg-green-500 hover:bg-green-600 border-green-500';
                        } else if (isSelected && !isCorrect) {
                          buttonVariant = 'default';
                          buttonClass = 'bg-red-500 hover:bg-red-600 border-red-500';
                        }
                      }

                      return (
                        <Button
                          key={option}
                          variant={buttonVariant}
                          onClick={() => handleNarrSelect(option)}
                          disabled={narrAnswered}
                          className={buttonClass}
                        >
                          {option}
                        </Button>
                      );
                    })}
                  </div>

                  {narrAnswered && (
                    <Button onClick={handleNarrNext} className="w-full">
                      Next
                    </Button>
                  )}
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
