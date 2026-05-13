import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { LanguageStat } from '@/lib/github/types';

export function LanguageChart({ data, onSelect }: { data: LanguageStat[]; onSelect: (language: string) => void }) {
  const chartData = data.slice(0, 12);
  return (
    <article className="h-96 rounded-3xl border border-white/10 bg-white/10 p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold text-white">Language distribution</h2>
        <p className="text-sm text-slate-400">Top {chartData.length}</p>
      </div>
      {chartData.length ? (
        <ResponsiveContainer width="100%" height="85%">
          <BarChart data={chartData} onClick={(event) => event?.activeLabel && onSelect(String(event.activeLabel))}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.12)" />
            <XAxis dataKey="language" stroke="#cbd5e1" tick={{ fontSize: 12 }} />
            <YAxis stroke="#cbd5e1" />
            <Tooltip contentStyle={{ background: '#020617', border: '1px solid rgba(255,255,255,.15)', borderRadius: 16 }} />
            <Bar dataKey="repoCount" fill="#38bdf8" radius={[8, 8, 0, 0]} />
            <Bar dataKey="totalStars" fill="#a78bfa" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      ) : <EmptyChart />}
    </article>
  );
}

function EmptyChart() {
  return <div className="grid h-64 place-items-center rounded-2xl border border-dashed border-white/15 text-slate-400">표시할 데이터가 없습니다.</div>;
}
