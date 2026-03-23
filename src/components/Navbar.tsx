'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useProgress } from '@/hooks/useProgress';
import { Flame, Trophy, BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Home', icon: BookOpen },
  { href: '/contrastive', label: 'Practice', icon: Flame },
  { href: '/verbs', label: 'Verbs', icon: Trophy },
];

export function Navbar() {
  const pathname = usePathname();
  const { progress, isLoaded } = useProgress();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-card/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-2xl font-bold font-[family-name:var(--font-heading)]">
              Tense <span className="text-primary">Navigator</span>
            </span>
          </Link>

          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                    isActive
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                </Link>
              );
            })}
          </div>

          {isLoaded && (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary">
                <Flame className="w-4 h-4 text-orange-500" />
                <span className="text-sm font-medium">{progress.currentStreak}</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary">
                <Trophy className="w-4 h-4 text-yellow-500" />
                <span className="text-sm font-medium">{progress.totalScore}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
