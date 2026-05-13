import { ExternalLink } from 'lucide-react';
import type { StarredRepo } from '@/lib/github/types';

const number = new Intl.NumberFormat('en-US');

export function RepoTable({ repos }: { repos: StarredRepo[] }) {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/10 p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold text-white">Repositories</h2>
        <p className="text-sm text-slate-400">{number.format(repos.length)} results</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] border-separate border-spacing-y-2 text-left text-sm">
          <thead className="text-slate-400">
            <tr>
              <th className="px-3 py-2">Repo</th>
              <th className="px-3 py-2">Language</th>
              <th className="px-3 py-2">Topics</th>
              <th className="px-3 py-2">Stars</th>
              <th className="px-3 py-2">Updated</th>
              <th className="px-3 py-2">State</th>
            </tr>
          </thead>
          <tbody>
            {repos.map((repo) => (
              <tr key={repo.id} className="bg-slate-950/70 align-top text-slate-200">
                <td className="rounded-l-2xl px-3 py-3">
                  <a href={repo.htmlUrl} target="_blank" rel="noreferrer" className="font-semibold text-sky-300 hover:text-sky-200">
                    {repo.fullName} <ExternalLink className="inline h-3 w-3" />
                  </a>
                  <p className="mt-1 max-w-lg text-xs text-slate-400">{repo.description ?? 'No description'}</p>
                </td>
                <td className="px-3 py-3">{repo.language ?? 'Unknown'}</td>
                <td className="px-3 py-3">
                  <div className="flex max-w-xs flex-wrap gap-1">
                    {repo.topics.slice(0, 5).map((topic) => <span key={topic} className="rounded-full bg-sky-400/10 px-2 py-1 text-xs text-sky-200">{topic}</span>)}
                  </div>
                </td>
                <td className="px-3 py-3">★ {number.format(repo.stargazersCount)}</td>
                <td className="px-3 py-3">{repo.updatedAt.slice(0, 10)}</td>
                <td className="rounded-r-2xl px-3 py-3">
                  <div className="flex gap-1">
                    {repo.archived && <span className="rounded-full bg-amber-400/10 px-2 py-1 text-xs text-amber-200">archived</span>}
                    {repo.fork && <span className="rounded-full bg-purple-400/10 px-2 py-1 text-xs text-purple-200">fork</span>}
                    {!repo.archived && !repo.fork && <span className="rounded-full bg-emerald-400/10 px-2 py-1 text-xs text-emerald-200">active</span>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
