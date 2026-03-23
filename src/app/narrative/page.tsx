'use client';

import { useState, useEffect } from 'react';
import { stories, storySegments } from '@/data/stories';
import { useProgress } from '@/hooks/useProgress';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BookOpen, CheckCircle2, XCircle, RotateCcw, Lightbulb, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

export default function NarrativePage() {
  const [selectedStory, setSelectedStory] = useState(stories[0].id);
  const [currentSegment, setCurrentSegment] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showFeedback, setShowFeedback] = useState<Record<string, boolean>>({});
  const [score, setScore] = useState(0);
  const { addScore, incrementStreak, resetStreak, markComplete } = useProgress();

  const currentStory = stories.find(s => s.id === selectedStory)!;
  const segments = storySegments[selectedStory as keyof typeof storySegments];
  const totalBlanks = currentStory.blanks.length;
  const answeredBlanks = Object.keys(answers).length;
  const progress = (answeredBlanks / totalBlanks) * 100;

  const getBlankOptions = (blankId: string) => {
    const blank = currentStory.blanks.find(b => b.id === blankId);
    if (!blank) return [];
    
    const correctAnswer = blank.correctAnswer;
    const verb = blank.verb;
    const tense = blank.tense;
    
    const allVerbs = ['was', 'were', 'had', 'did', 'went', 'came', 'saw', 'ate', 'took', 'got', 'made', 'knew', 'thought', 'bought', 'sold', 'told', 'said', 'found', 'felt', 'became', 'began', 'broke', 'chose', 'drew', 'drove', 'flew', 'forgot', 'gave', 'grew', 'heard', 'held', 'hid', 'kept', 'left', 'lent', 'met', 'paid', 'put', 'rang', 'rode', 'ran', 'sang', 'shook', 'slept', 'spoke', 'spent', 'stood', 'stole', 'swam', 'taught', 'threw', 'woke', 'wore', 'won', 'wrote', 'stolen', 'broken', 'chosen', 'drawn', 'driven', 'flown', 'forgotten', 'given', 'grown', 'heard', 'hidden', 'kept', 'left', 'lost', 'made', 'met', 'paid', 'put', 'read', 'ridden', 'rung', 'run', 'said', 'seen', 'sent', 'shut', 'sung', 'sat', 'spoken', 'spent', 'stolen', 'swum', 'taken', 'taught', 'torn', 'told', 'thought', 'thrown', 'understood', 'woken', 'worn', 'written'];
    
    const options = [correctAnswer];
    const wrongOptions = allVerbs
      .filter(v => v !== correctAnswer)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    
    return [...options, ...wrongOptions].sort(() => Math.random() - 0.5);
  };

  const handleAnswer = (blankId: string, answer: string) => {
    if (showFeedback[blankId]) return;
    
    const blank = currentStory.blanks.find(b => b.id === blankId);
    if (!blank) return;

    const isCorrect = answer === blank.correctAnswer;
    
    setAnswers(prev => ({ ...prev, [blankId]: answer }));
    setShowFeedback(prev => ({ ...prev, [blankId]: true }));

    if (isCorrect) {
      setScore(prev => prev + 10);
      addScore(10);
      incrementStreak();
      toast.success('Correct!', {
        description: `${blank.verb} (${blank.tense.replace('-', ' ')})`,
        icon: <CheckCircle2 className="h-4 w-4 text-green-500" />,
      });
    } else {
      resetStreak();
      toast.error(`Incorrect. The answer is "${blank.correctAnswer}"`, {
        description: `${blank.verb} (${blank.tense.replace('-', ' ')})`,
        icon: <XCircle className="h-4 w-4 text-red-500" />,
      });
    }
  };

  const handleNextSegment = () => {
    if (currentSegment < segments.length - 1) {
      setCurrentSegment(prev => prev + 1);
    }
  };

  const handleRestart = () => {
    setCurrentSegment(0);
    setAnswers({});
    setShowFeedback({});
    setScore(0);
  };

  const isSegmentComplete = (segmentBlankIds: string[]) => {
    return segmentBlankIds.every(id => showFeedback[id]);
  };

  const allComplete = answeredBlanks === totalBlanks;

  return (
    <div className="min-h-[calc(100vh-4rem)] py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-cyan-400/10 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
                Narrative Storytelling
              </h1>
              <p className="text-muted-foreground text-sm">Fill in the blanks of the story</p>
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

        <Tabs value={selectedStory} onValueChange={(v: string) => { setSelectedStory(v); setCurrentSegment(0); setAnswers({}); setShowFeedback({}); setScore(0); }} className="mb-8">
          <TabsList className="grid grid-cols-3 w-full">
            {stories.map(story => (
              <TabsTrigger key={story.id} value={story.id} className="text-xs sm:text-sm">
                {story.title.split(' ').slice(0, 2).join(' ')}
              </TabsTrigger>
            ))}
          </TabsList>
          {stories.map(story => (
            <TabsContent key={story.id} value={story.id}>
              <Card className="bg-card/50 backdrop-blur border-border mt-4">
                <CardHeader>
                  <CardTitle className="text-xl" style={{ fontFamily: 'var(--font-heading)' }}>
                    {story.title}
                  </CardTitle>
                  <CardDescription>{story.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Progress value={progress} className="mb-4 h-2" />
                  <div className="text-sm text-muted-foreground mb-4">
                    {answeredBlanks} of {totalBlanks} blanks filled
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>

        <Card className="bg-card/50 backdrop-blur border-border">
          <CardContent className="p-6">
            {segments.slice(0, currentSegment + 1).map((segment, segIndex) => (
              <div key={segIndex} className="mb-6 last:mb-0">
                <p className="text-lg leading-relaxed">
                  {segment.text.split('___').map((part, i, arr) => {
                    const blankId = segment.blankIds[i];
                    if (!blankId) return part;
                    
                    const blank = currentStory.blanks.find(b => b.id === blankId);
                    const userAnswer = answers[blankId];
                    const isAnswered = showFeedback[blankId];
                    const isCorrect = userAnswer === blank?.correctAnswer;
                    
                    return (
                      <span key={i}>
                        {part}
                        <span className={`
                          inline-flex items-center gap-2 mx-1 px-2 py-1 rounded font-mono text-sm
                          ${isAnswered 
                            ? (isCorrect ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400')
                            : 'bg-primary/20 text-primary'
                          }
                        `}>
                          {isAnswered ? (
                            <>
                              {userAnswer}
                              {isCorrect ? (
                                <CheckCircle2 className="w-3 h-3 text-green-500" />
                              ) : (
                                <XCircle className="w-3 h-3 text-red-500" />
                              )}
                            </>
                          ) : (
                            <span className="flex items-center gap-2">
                              {blank?.hint}
                              <Lightbulb className="w-3 h-3 text-yellow-500" />
                            </span>
                          )}
                        </span>
                      </span>
                    );
                  })}
                </p>
                
                {!showFeedback[segment.blankIds[0]] && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {getBlankOptions(segment.blankIds[0]).map((option) => (
                      <Button
                        key={option}
                        variant="outline"
                        size="sm"
                        onClick={() => handleAnswer(segment.blankIds[0], option)}
                        className="font-mono"
                      >
                        {option}
                      </Button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {currentSegment < segments.length - 1 && isSegmentComplete(segments[currentSegment].blankIds) && (
              <Button
                onClick={handleNextSegment}
                className="w-full mt-6 bg-primary hover:bg-primary/90"
              >
                Continue Story
              </Button>
            )}

            {allComplete && (
              <div className="mt-6 p-4 rounded-lg bg-green-500/10 border border-green-500/30">
                <div className="flex items-center gap-2 text-green-400">
                  <Sparkles className="w-5 h-5" />
                  <span className="font-medium">Story Complete! You scored {score} points!</span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
