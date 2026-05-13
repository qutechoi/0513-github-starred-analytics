import type { LanguageStat, RepoFilters, TopicStat } from '@/lib/github/types';

export function FilterBar({
  filters,
  onChange,
  languages,
  topics,
}: {
  filters: RepoFilters;
  onChange: (filters: RepoFilters) => void;
  languages: LanguageStat[];
  topics: TopicStat[];
}) {
  return (
    <section className="grid gap-3 rounded-3xl border border-white/10 bg-white/10 p-4 md:grid-cols-6">
      <input
        value={filters.query ?? ''}
        onChange={(event) => onChange({ ...filters, query: event.target.value })}
        placeholder="repo, description, topic 검색"
        className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none md:col-span-2"
      />
      <select value={filters.language ?? ''} onChange={(event) => onChange({ ...filters, language: event.target.value || undefined })} className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white">
        <option value="">All languages</option>
        {languages.map((item) => <option key={item.language} value={item.language}>{item.language}</option>)}
      </select>
      <select value={filters.topic ?? ''} onChange={(event) => onChange({ ...filters, topic: event.target.value || undefined })} className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white">
        <option value="">All topics</option>
        {topics.map((item) => <option key={item.topic} value={item.topic}>{item.topic}</option>)}
      </select>
      <select value={filters.sortBy ?? 'stars'} onChange={(event) => onChange({ ...filters, sortBy: event.target.value as RepoFilters['sortBy'] })} className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white">
        <option value="stars">Stars</option>
        <option value="updated">Updated</option>
        <option value="starred">Starred</option>
      </select>
      <div className="flex items-center justify-around gap-3 rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm">
        <label className="flex items-center gap-2"><input type="checkbox" checked={filters.includeArchived ?? true} onChange={(e) => onChange({ ...filters, includeArchived: e.target.checked })} /> archived</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={filters.includeForks ?? true} onChange={(e) => onChange({ ...filters, includeForks: e.target.checked })} /> forks</label>
      </div>
    </section>
  );
}
