'use client';

import Link from 'next/link';
import { 
  GitCompareArrows, 
  BookOpen, 
  Lightbulb, 
  ArrowRight,
  Sparkles,
  Target,
  Zap
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useProgress } from '@/hooks/useProgress';

const exercises = [
  {
    id: 'contrastive',
    title: 'Contrastive Challenges',
    description: 'Pit tenses against each other using time triggers. Learn when to use Simple Past vs Present Perfect.',
    icon: GitCompareArrows,
    href: '/contrastive',
    color: 'text-orange-500',
    bgColor: 'bg-orange-500/10',
    borderColor: 'border-orange-500/30',
  },
  {
    id: 'narrative',
    title: 'Narrative Storytelling',
    description: 'Fill in the blanks of engaging stories. Toggle between Simple Past and Past Continuous.',
    icon: BookOpen,
    href: '/narrative',
    color: 'text-cyan-400',
    bgColor: 'bg-cyan-400/10',
    borderColor: 'border-cyan-400/30',
  },
  {
    id: 'contextual',
    title: 'Contextual Logic',
    description: 'Predict the future using Simple Future vs Future Continuous. See how context changes meaning.',
    icon: Lightbulb,
    href: '/contextual',
    color: 'text-rose-500',
    bgColor: 'bg-rose-500/10',
    borderColor: 'border-rose-500/30',
  },
];

const features = [
  { icon: Target, label: '60+ Irregular Verbs' },
  { icon: Zap, label: 'Instant Feedback' },
  { icon: Sparkles, label: 'Progress Tracking' },
];

export default function HomePage() {
  const { progress, isLoaded } = useProgress();

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <section className="relative py-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">Master English Tenses</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 animate-slide-up" style={{ fontFamily: 'var(--font-heading)' }}>
            The <span className="text-primary">Tense</span> Navigator
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Move past simple memorization. Learn how different tenses interact in real-world contexts through interactive exercises.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-16 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            {features.map((feature, i) => (
              <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50 border border-border">
                <feature.icon className="w-4 h-4 text-primary" />
                <span className="text-sm">{feature.label}</span>
              </div>
            ))}
          </div>

          {isLoaded && progress.totalScore > 0 && (
            <div className="mb-12 animate-scale-in">
              <div className="inline-flex items-center gap-6 px-6 py-3 rounded-xl bg-card border border-border">
                <div className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-primary" />
                  <span className="text-lg font-semibold">{progress.totalScore} pts</span>
                </div>
                <div className="w-px h-6 bg-border" />
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-orange-500" />
                  <span className="text-lg font-semibold">{progress.bestStreak} best streak</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12" style={{ fontFamily: 'var(--font-heading)' }}>
            Choose Your Practice
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {exercises.map((exercise, i) => (
              <Link key={exercise.id} href={exercise.href}>
                <Card 
                  className={`h-full card-glow cursor-pointer border ${exercise.borderColor} bg-card/50 backdrop-blur hover:bg-card transition-all duration-300 hover:-translate-y-1`}
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-xl ${exercise.bgColor} flex items-center justify-center mb-4`}>
                      <exercise.icon className={`w-6 h-6 ${exercise.color}`} />
                    </div>
                    <CardTitle className="text-xl" style={{ fontFamily: 'var(--font-heading)' }}>
                      {exercise.title}
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      {exercise.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className={`flex items-center gap-2 text-sm font-medium ${exercise.color}`}>
                      Start Practice
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-br from-primary/10 via-card to-cyan-500/10 border-border">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
                Ready to Master Irregular Verbs?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                Browse our complete reference of 70+ irregular verbs. Search, filter, and practice at your own pace.
              </p>
              <Link 
                href="/verbs"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                View Verb Reference
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
