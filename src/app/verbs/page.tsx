'use client';

import { useState, useMemo } from 'react';
import { irregularVerbs } from '@/data/verbs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Search, 
  Trophy, 
  ArrowUpDown, 
  ArrowUp, 
  ArrowDown,
  Eye
} from 'lucide-react';

type SortField = 'base' | 'past' | 'pastParticiple';
type SortDirection = 'asc' | 'desc';

export default function VerbsPage() {
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState<SortField>('base');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [pattern, setPattern] = useState<string | null>(null);

  const filteredAndSortedVerbs = useMemo(() => {
    let verbs = [...irregularVerbs];

    if (search) {
      const searchLower = search.toLowerCase();
      verbs = verbs.filter(v => 
        v.base.toLowerCase().includes(searchLower) ||
        v.past.toLowerCase().includes(searchLower) ||
        v.pastParticiple.toLowerCase().includes(searchLower)
      );
    }

    if (pattern) {
      verbs = verbs.filter(v => v.past === v.pastParticiple);
    }

    verbs.sort((a, b) => {
      const aVal = a[sortField].toLowerCase();
      const bVal = b[sortField].toLowerCase();
      const cmp = aVal.localeCompare(bVal);
      return sortDirection === 'asc' ? cmp : -cmp;
    });

    return verbs;
  }, [search, sortField, sortDirection, pattern]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ArrowUpDown className="w-4 h-4 opacity-50" />;
    return sortDirection === 'asc' 
      ? <ArrowUp className="w-4 h-4 text-primary" /> 
      : <ArrowDown className="w-4 h-4 text-primary" />;
  };

  const patterns = [
    { label: 'All Verbs', value: null },
    { label: 'Same Past & Participle', value: 'same' },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center">
            <Trophy className="w-6 h-6 text-yellow-500" />
          </div>
          <div>
            <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
              Irregular Verbs Reference
            </h1>
            <p className="text-muted-foreground text-sm">
              {irregularVerbs.length} verbs in total
            </p>
          </div>
        </div>

        <Card className="bg-card/50 backdrop-blur border-border mb-6">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search verbs..."
                  value={search}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
                  className="pl-10 bg-secondary/50 border-border"
                />
              </div>
              <div className="flex gap-2">
                {patterns.map((p) => (
                  <Button
                    key={p.label}
                    variant={pattern === p.value ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setPattern(p.value === 'same' ? 'same' : null)}
                    className={pattern === p.value ? 'bg-primary hover:bg-primary/90' : ''}
                  >
                    {p.label}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-secondary/30">
                  <th 
                    className="text-left p-4 font-medium cursor-pointer hover:bg-secondary/50 transition-colors"
                    onClick={() => handleSort('base')}
                  >
                    <div className="flex items-center gap-2">
                      Base Form
                      <SortIcon field="base" />
                    </div>
                  </th>
                  <th 
                    className="text-left p-4 font-medium cursor-pointer hover:bg-secondary/50 transition-colors"
                    onClick={() => handleSort('past')}
                  >
                    <div className="flex items-center gap-2">
                      Simple Past
                      <SortIcon field="past" />
                    </div>
                  </th>
                  <th 
                    className="text-left p-4 font-medium cursor-pointer hover:bg-secondary/50 transition-colors"
                    onClick={() => handleSort('pastParticiple')}
                  >
                    <div className="flex items-center gap-2">
                      Past Participle
                      <SortIcon field="pastParticiple" />
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredAndSortedVerbs.map((verb, index) => (
                  <tr 
                    key={verb.base} 
                    className={`
                      border-b border-border/50 hover:bg-secondary/30 transition-colors
                      ${index % 2 === 0 ? 'bg-card/30' : 'bg-card/50'}
                      ${verb.past === verb.pastParticiple ? 'bg-green-500/5' : ''}
                    `}
                  >
                    <td className="p-4">
                      <span className="font-medium">{verb.base}</span>
                      {verb.past === verb.pastParticiple && (
                        <Badge variant="outline" className="ml-2 text-xs text-green-400 border-green-400/30">
                          Same form
                        </Badge>
                      )}
                    </td>
                    <td className="p-4 font-mono text-muted-foreground">{verb.past}</td>
                    <td className="p-4 font-mono text-muted-foreground">{verb.pastParticiple}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {filteredAndSortedVerbs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No verbs found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
