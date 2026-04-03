import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, BarChart, Bar,
} from 'recharts';
import { fmt, fmtShort } from '../utils/helpers';
import { CATEGORY_COLORS } from '../data/mockData';

const tooltipStyle = {
  background: 'var(--bg-elevated)',
  border: '1px solid var(--border-strong)',
  borderRadius: 8,
  fontSize: 13,
  color: 'var(--text-primary)',
  boxShadow: 'var(--shadow)',
};

/* ─── Balance Trend ─── */
export function BalanceTrendChart({ data }) {
  if (!data?.length) return <EmptyChart label="No trend data yet" />;
  const enriched = data.map((d, i) => {
    const cumBalance = data.slice(0, i + 1).reduce((s, r) => s + r.income - r.expense, 0);
    return { ...d, balance: cumBalance };
  });

  return (
    <div className="fade-in-2" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 24 }}>
      <div style={{ marginBottom: 20 }}>
        <div className="display" style={{ fontSize: 15, fontWeight: 700 }}>Balance Trend</div>
        <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>Monthly net position over time</div>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={enriched} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="balGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4f9dff" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#4f9dff" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--text-secondary)' }} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={fmtShort} tick={{ fontSize: 11, fill: 'var(--text-secondary)' }} axisLine={false} tickLine={false} width={48} />
          <Tooltip formatter={(v) => [fmt(v), 'Balance']} contentStyle={tooltipStyle} />
          <Area type="monotone" dataKey="balance" stroke="#4f9dff" strokeWidth={2.5} fill="url(#balGrad)" dot={{ fill: '#4f9dff', r: 4, strokeWidth: 0 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

/* ─── Income vs Expense ─── */
export function IncomeExpenseChart({ data }) {
  if (!data?.length) return <EmptyChart label="No data yet" />;
  return (
    <div className="fade-in-3" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 24 }}>
      <div style={{ marginBottom: 20 }}>
        <div className="display" style={{ fontSize: 15, fontWeight: 700 }}>Income vs Expenses</div>
        <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>Monthly comparison</div>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} margin={{ top: 5, right: 0, left: 0, bottom: 0 }} barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--text-secondary)' }} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={fmtShort} tick={{ fontSize: 11, fill: 'var(--text-secondary)' }} axisLine={false} tickLine={false} width={48} />
          <Tooltip formatter={(v, n) => [fmt(v), n === 'income' ? 'Income' : 'Expense']} contentStyle={tooltipStyle} />
          <Bar dataKey="income" fill="#00e5a0" radius={[4,4,0,0]} maxBarSize={28} />
          <Bar dataKey="expense" fill="#ff4f6a" radius={[4,4,0,0]} maxBarSize={28} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

/* ─── Category Pie ─── */
export function CategoryPieChart({ data }) {
  if (!data?.length) return <EmptyChart label="No expense data yet" />;
  const top = data.slice(0, 7);
  const RADIAN = Math.PI / 180;
  const renderLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
    if (percent < 0.06) return null;
    const r = innerRadius + (outerRadius - innerRadius) * 0.5;
    return (
      <text x={cx + r * Math.cos(-midAngle * RADIAN)} y={cy + r * Math.sin(-midAngle * RADIAN)}
        fill="white" textAnchor="middle" dominantBaseline="central" fontSize={10} fontWeight={700}>
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div className="fade-in-4" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 24 }}>
      <div style={{ marginBottom: 16 }}>
        <div className="display" style={{ fontSize: 15, fontWeight: 700 }}>Spending Breakdown</div>
        <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>By category</div>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie data={top} cx="50%" cy="50%" innerRadius={55} outerRadius={90}
            dataKey="value" labelLine={false} label={renderLabel}>
            {top.map((entry, i) => (
              <Cell key={i} fill={CATEGORY_COLORS[entry.name] || '#888'} />
            ))}
          </Pie>
          <Tooltip formatter={(v) => [fmt(v)]} contentStyle={tooltipStyle} />
        </PieChart>
      </ResponsiveContainer>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 16px', marginTop: 8 }}>
        {top.map((entry) => (
          <div key={entry.name} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11 }}>
            <div style={{ width: 8, height: 8, borderRadius: 2, background: CATEGORY_COLORS[entry.name] || '#888', flexShrink: 0 }} />
            <span style={{ color: 'var(--text-secondary)' }}>{entry.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function EmptyChart({ label }) {
  return (
    <div style={{
      background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)',
      padding: 24, display: 'flex', alignItems: 'center', justifyContent: 'center',
      height: 280, color: 'var(--text-muted)', fontSize: 14,
    }}>
      {label}
    </div>
  );
}
