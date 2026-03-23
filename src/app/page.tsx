'use client';

import Link from 'next/link';
import { 
  ArrowRight,
  Sparkles,
  Clock,
  Play,
  BookOpen
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { tenses, tenseCategories } from '@/data/tenses';

export default function HomePage() {
  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <section className="relative py-16 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-6 animate-fade-in">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">12 Tenses to Master</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-4 animate-slide-up" style={{ fontFamily: 'var(--font-heading)' }}>
            The <span className="text-primary">Tense</span> Navigator
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Select a tense to learn its theory and practice with multiple exercises.
          </p>
        </div>
      </section>

      {tenseCategories.map((category, catIndex) => (
        <section key={category.id} className="py-10 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                category.id === 'present' ? 'bg-cyan-500/10' :
                category.id === 'past' ? 'bg-orange-500/10' :
                'bg-rose-500/10'
              }`}>
                <Clock className={`w-5 h-5 ${
                  category.id === 'present' ? 'text-cyan-400' :
                  category.id === 'past' ? 'text-orange-500' :
                  'text-rose-500'
                }`} />
              </div>
              <h2 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
                {category.name}
              </h2>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {category.tenses.map((tense, i) => (
                <Link key={tense.id} href={`/tenses/${tense.id}`}>
                  <Card 
                    className={`h-full card-glow cursor-pointer border transition-all duration-300 hover:-translate-y-1 ${
                      category.id === 'present' ? 'border-cyan-500/20 hover:border-cyan-400/50' :
                      category.id === 'past' ? 'border-orange-500/20 hover:border-orange-400/50' :
                      'border-rose-500/20 hover:border-rose-400/50'
                    }`}
                    style={{ animationDelay: `${catIndex * 0.1 + i * 0.05}s` }}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg" style={{ fontFamily: 'var(--font-heading)' }}>
                          {tense.name}
                        </CardTitle>
                        <Play className={`w-4 h-4 ${
                          category.id === 'present' ? 'text-cyan-400' :
                          category.id === 'past' ? 'text-orange-500' :
                          'text-rose-500'
                        }`} />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                        {tense.usage.slice(0, 2).join('. ')}.
                      </p>
                      <Badge variant="outline" className="text-xs font-mono">
                        {tense.formula}
                      </Badge>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-br from-primary/10 via-card to-cyan-500/10 border-border">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
                Need a Verb Reference?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                Browse our complete reference of 70+ irregular verbs. Search, filter, and practice at your own pace.
              </p>
              <Link 
                href="/verbs"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                View Irregular Verbs
                <ArrowRight className="w-4 h-4" />
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
