'use client';

import { useMemo, useState } from 'react';
import { Loader2, Search, ShieldAlert, Sparkles, Star } from 'lucide-react';
import { filterRepos } from '@/lib/analytics/filters';
import type { AnalyticsSummary, LanguageStat, RepoFilters, StarredRepo, TimelinePoint, TopicStat } from '@/lib/github/types';
import { FilterBar } from './FilterBar';
import { LanguageChart } from './LanguageChart';
import { RepoTable } from './RepoTable';
import { StarredTimelineChart } from './StarredTimelineChart';
import { SummaryCards } from './SummaryCards';
import { TopicChart } from './TopicChart';

type ApiResponse = {
  repos: StarredRepo[];
  summary: AnalyticsSummary;
  analytics: {
    languages: LanguageStat[];
    topics: TopicStat[];
    timeline: TimelinePoint[];
    licenses: { license: string; repoCount: number }[];
    states: { label: string; repoCount: number }[];
  };
  cached: boolean;
};

const famousGitHubUsers = [
  { name: 'Linus Torvalds', username: 'torvalds' },
  { name: 'Guido van Rossum', username: 'gvanrossum' },
  { name: 'Evan You', username: 'yyx990803' },
  { name: 'Dan Abramov', username: 'gaearon' },
  { name: 'Ryan Dahl', username: 'ry' },
  { name: 'Sindre Sorhus', username: 'sindresorhus' },
  { name: 'Addy Osmani', username: 'addyosmani' },
  { name: 'Kent C. Dodds', username: 'kentcdodds' },
  { name: 'Paul Irish', username: 'paulirish' },
  { name: 'TJ Holowaychuk', username: 'tj' },
  { name: 'Jake Archibald', username: 'jakearchibald' },
  { name: 'Wes Bos', username: 'wesbos' },
  { name: 'Sarah Drasner', username: 'sdras' },
  { name: 'Una Kravets', username: 'una' },
  { name: 'Maggie Appleton', username: 'maggieappleton' },
  { name: 'Tom Preston-Werner', username: 'mojombo' },
  { name: 'Chris Wanstrath', username: 'defunkt' },
  { name: 'John Resig', username: 'jeresig' },
  { name: 'DHH', username: 'dhh' },
  { name: 'Vercel', username: 'vercel' },
];

export function Dashboard() {
  const [username, setUsername] = useState('torvalds');
  const [token, setToken] = useState('');
  const [data, setData] = useState<ApiResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<RepoFilters>({ sortBy: 'stars', includeArchived: true, includeForks: true });

  const filteredRepos = useMemo(() => filterRepos(data?.repos ?? [], filters), [data?.repos, filters]);

  async function loadRepos(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (username.trim()) params.set('username', username.trim());
      const response = await fetch(`/api/starred?${params.toString()}`, {
        headers: token.trim() ? { Authorization: `Bearer ${token.trim()}` } : undefined,
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error ?? 'GitHub 데이터를 불러오지 못했습니다.');
      setData(body);
      setFilters({ sortBy: 'stars', includeArchived: true, includeForks: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-8 px-5 py-8 sm:px-8 lg:px-10">
      <section className="rounded-[2rem] border border-white/10 bg-white/10 p-6 shadow-2xl shadow-sky-950/40 backdrop-blur md:p-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-sky-300/10 px-3 py-1 text-sm text-sky-100">
              <Sparkles className="h-4 w-4" /> GitHub Starred Repo Analytics
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white md:text-6xl">
              내가 별표한 오픈소스를 언어와 토픽으로 분석하세요.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 md:text-lg">
              GitHub starred repositories를 가져와 언어 분포, 토픽 트렌드, starred timeline, 라이선스와 활동 상태를 한 화면에서 보여주는 대시보드입니다.
            </p>
          </div>

          <form onSubmit={loadRepos} className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-950/80 p-4 shadow-xl">
            <label className="text-sm font-medium text-slate-200" htmlFor="username">GitHub username</label>
            <div className="mt-2 flex gap-2">
              <input
                id="username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder="octocat"
                className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none ring-sky-400 transition focus:ring-2"
              />
              <button className="inline-flex items-center gap-2 rounded-2xl bg-sky-400 px-4 py-3 font-semibold text-slate-950 transition hover:bg-sky-300 disabled:opacity-60" disabled={loading}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                분석
              </button>
            </div>
            <label className="mt-4 block text-sm font-medium text-slate-200" htmlFor="famous-users">Famous GitHub users</label>
            <select
              id="famous-users"
              value={famousGitHubUsers.some((user) => user.username === username) ? username : ''}
              onChange={(event) => {
                if (event.target.value) setUsername(event.target.value);
              }}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none ring-sky-400 transition focus:ring-2"
            >
              <option value="">직접 입력 또는 유명 사용자 선택</option>
              {famousGitHubUsers.map((user) => (
                <option key={user.username} value={user.username}>
                  {user.name} — {user.username}
                </option>
              ))}
            </select>
            <p className="mt-2 text-xs text-slate-400">선택하면 username 입력칸에 자동으로 채워지고, 직접 수정도 가능합니다.</p>
            <label className="mt-4 block text-sm font-medium text-slate-200" htmlFor="token">Token optional</label>
            <input
              id="token"
              type="password"
              value={token}
              onChange={(event) => setToken(event.target.value)}
              placeholder="rate limit 완화용, 저장하지 않음"
              className="mt-2 w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none ring-sky-400 transition focus:ring-2"
            />
          </form>
        </div>
      </section>

      {error && (
        <div className="flex items-center gap-3 rounded-2xl border border-red-400/30 bg-red-500/10 p-4 text-red-100">
          <ShieldAlert className="h-5 w-5" /> {error}
        </div>
      )}

      {!data && !loading && (
        <section className="grid gap-4 rounded-3xl border border-dashed border-white/15 bg-white/5 p-8 text-center text-slate-300">
          <Star className="mx-auto h-12 w-12 text-sky-300" />
          <p>username을 입력하고 분석을 시작하세요. 예시 기본값은 torvalds입니다.</p>
        </section>
      )}

      {data && (
        <>
          <SummaryCards summary={data.summary} cached={data.cached} />
          <FilterBar filters={filters} onChange={setFilters} languages={data.analytics.languages} topics={data.analytics.topics} />
          <section className="grid gap-5 xl:grid-cols-2">
            <LanguageChart data={data.analytics.languages} onSelect={(language) => setFilters((current) => ({ ...current, language }))} />
            <TopicChart data={data.analytics.topics} onSelect={(topic) => setFilters((current) => ({ ...current, topic }))} />
          </section>
          <StarredTimelineChart data={data.analytics.timeline} />
          <RepoTable repos={filteredRepos} />
        </>
      )}
    </main>
  );
}
