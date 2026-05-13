import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { TopicStat } from '@/lib/github/types';

export function TopicChart({ data, onSelect }: { data: TopicStat[]; onSelect: (topic: string) => void }) {
  const chartData = data.slice(0, 15);
  return (
    <article className="h-96 rounded-3xl border border-white/10 bg-white/10 p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold text-white">Topic frequency</h2>
        <p className="text-sm text-slate-400">클릭해서 필터링</p>
      </div>
      {chartData.length ? (
        <ResponsiveContainer width="100%" height="85%">
          <BarChart data={chartData} layout="vertical" margin={{ left: 24 }} onClick={(event) => event?.activeLabel && onSelect(String(event.activeLabel))}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.12)" />
            <XAxis type="number" stroke="#cbd5e1" />
            <YAxis type="category" dataKey="topic" stroke="#cbd5e1" width={90} tick={{ fontSize: 12 }} />
            <Tooltip contentStyle={{ background: '#020617', border: '1px solid rgba(255,255,255,.15)', borderRadius: 16 }} />
            <Bar dataKey="repoCount" fill="#22d3ee" radius={[0, 8, 8, 0]} />
          </BarChart>
        </ResponsiveContainer>
      ) : <div className="grid h-64 place-items-center rounded-2xl border border-dashed border-white/15 text-slate-400">토픽이 있는 repo가 없습니다.</div>}
    </article>
  );
}
