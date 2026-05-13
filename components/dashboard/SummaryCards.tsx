import { Archive, Code2, GitFork, Star, Tags } from 'lucide-react';
import type { AnalyticsSummary } from '@/lib/github/types';

const number = new Intl.NumberFormat('en-US');

export function SummaryCards({ summary, cached }: { summary: AnalyticsSummary; cached: boolean }) {
  const cards = [
    { label: 'Starred repos', value: number.format(summary.totalRepos), icon: Star },
    { label: 'Combined stars', value: number.format(summary.totalStars), icon: Star },
    { label: 'Top language', value: summary.topLanguage ?? 'N/A', icon: Code2 },
    { label: 'Top topic', value: summary.topTopic ?? 'N/A', icon: Tags },
    { label: 'Archived', value: number.format(summary.archivedCount), icon: Archive },
    { label: 'Forks', value: number.format(summary.forkCount), icon: GitFork },
  ];

  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div key={card.label} className="rounded-3xl border border-white/10 bg-white/10 p-5 shadow-lg backdrop-blur">
            <Icon className="mb-4 h-5 w-5 text-sky-300" />
            <p className="text-sm text-slate-400">{card.label}</p>
            <p className="mt-1 truncate text-2xl font-bold text-white">{card.value}</p>
          </div>
        );
      })}
      {cached && <p className="text-xs text-slate-400 sm:col-span-2 lg:col-span-3 xl:col-span-6">캐시된 응답을 사용했습니다.</p>}
    </section>
  );
}
