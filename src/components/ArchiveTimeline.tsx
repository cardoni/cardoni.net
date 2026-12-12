'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

interface ArchiveDatum {
  year: string;
  essays: number;
}

interface ArchiveTimelineProps {
  data: ArchiveDatum[];
}

const BAR_COLORS = ['#1d4ed8', '#c84b24', '#3d4552', '#526d82'];

export default function ArchiveTimeline({ data }: ArchiveTimelineProps) {
  return (
    <div className="archive-chart" role="img" aria-label="Bar chart showing notes published by year">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 4, bottom: 0, left: -28 }} accessibilityLayer>
          <CartesianGrid vertical={false} stroke="currentColor" strokeOpacity={0.12} />
          <XAxis
            dataKey="year"
            axisLine={false}
            tickLine={false}
            tick={{ fill: 'currentColor', fontSize: 11, fontFamily: 'var(--font-mono)' }}
          />
          <YAxis
            allowDecimals={false}
            axisLine={false}
            tickLine={false}
            tick={{ fill: 'currentColor', fontSize: 11, fontFamily: 'var(--font-mono)' }}
          />
          <Tooltip
            cursor={{ fill: 'currentColor', fillOpacity: 0.05 }}
            contentStyle={{
              background: 'var(--surface)',
              border: '1px solid var(--rule-strong)',
              borderRadius: 2,
              color: 'var(--ink)',
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
            }}
            formatter={(value) => [`${value} notes`, 'Published']}
            labelFormatter={(label) => `Year ${label}`}
          />
          <Bar dataKey="essays" radius={[2, 2, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={entry.year} fill={BAR_COLORS[index % BAR_COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
