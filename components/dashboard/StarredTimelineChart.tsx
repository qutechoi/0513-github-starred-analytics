import { Line, LineChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { TimelinePoint } from '@/lib/github/types';

export function StarredTimelineChart({ data }: { data: TimelinePoint[] }) {
  return (
    <article className="h-80 rounded-3xl border border-white/10 bg-white/10 p-5">
      <h2 className="mb-4 text-xl font-bold text-white">Starred timeline</h2>
      {data.length ? (
        <ResponsiveContainer width="100%" height="85%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.12)" />
            <XAxis dataKey="month" stroke="#cbd5e1" />
            <YAxis stroke="#cbd5e1" />
            <Tooltip contentStyle={{ background: '#020617', border: '1px solid rgba(255,255,255,.15)', borderRadius: 16 }} />
            <Line type="monotone" dataKey="starredCount" stroke="#f472b6" strokeWidth={3} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      ) : (
        <div className="grid h-56 place-items-center rounded-2xl border border-dashed border-white/15 px-6 text-center text-slate-400">
          starred_at 정보가 없습니다. GitHub starred media type 또는 인증이 필요한 계정에서는 timeline이 비어 있을 수 있습니다.
        </div>
      )}
    </article>
  );
}
