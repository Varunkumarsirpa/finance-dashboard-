import { useStore } from '../store/useStore';
import { computeSummary, groupByMonth, groupByCategory, fmt, getMonthKey, getMonth } from '../utils/helpers';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '../data/mockData';
import { TrendingUp, TrendingDown, AlertCircle, CheckCircle, Target, Zap } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const tooltipStyle = {
  background: 'var(--bg-elevated)', border: '1px solid var(--border-strong)',
  borderRadius: 8, fontSize: 13, color: 'var(--text-primary)',
};

export default function Insights() {
  const { transactions } = useStore();

  const categoryData = groupByCategory(transactions);
  const monthlyData = groupByMonth(transactions);

  // Savings rate
  const { income, expense } = computeSummary(transactions);
  const savingsRate = income > 0 ? ((income - expense) / income) * 100 : 0;

  // Top spending category
  const topCategory = categoryData[0];

  // Latest 2 months comparison
  const lastTwo = monthlyData.slice(-2);
  const prevMonth = lastTwo[0];
  const currMonth = lastTwo[1];
  const expenseDiff = currMonth && prevMonth ? currMonth.expense - prevMonth.expense : 0;
  const expenseChangePct = prevMonth?.expense > 0 ? (expenseDiff / prevMonth.expense) * 100 : 0;

  // Average monthly spend
  const avgMonthlyExpense = monthlyData.length > 0
    ? monthlyData.reduce((s, m) => s + m.expense, 0) / monthlyData.length
    : 0;

  // Budget health
  const budgetHealth = savingsRate > 20 ? 'good' : savingsRate > 0 ? 'warning' : 'danger';
  const healthColor = { good: 'var(--accent-green)', warning: 'var(--accent-amber)', danger: 'var(--accent-red)' }[budgetHealth];
  const healthLabel = { good: 'Healthy', warning: 'Caution', danger: 'Over Budget' }[budgetHealth];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Header */}
      <div className="fade-in">
        <div className="display" style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em' }}>Insights</div>
        <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
          Patterns and observations from your financial data
        </div>
      </div>

      {/* Key metrics row */}
      <div className="fade-in-1" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        <InsightCard
          icon={Target}
          iconColor="var(--accent-green)"
          label="Savings Rate"
          value={`${savingsRate.toFixed(1)}%`}
          sub={savingsRate >= 20 ? 'Above the recommended 20%' : 'Try to save at least 20%'}
          good={savingsRate >= 20}
        />
        <InsightCard
          icon={Zap}
          iconColor="var(--accent-amber)"
          label="Avg Monthly Spend"
          value={fmt(avgMonthlyExpense)}
          sub="Based on all recorded months"
        />
        <InsightCard
          icon={budgetHealth === 'good' ? CheckCircle : AlertCircle}
          iconColor={healthColor}
          label="Budget Health"
          value={healthLabel}
          sub={budgetHealth === 'good' ? 'Income exceeds expenses' : 'Expenses close to or exceed income'}
          good={budgetHealth === 'good'}
          bad={budgetHealth === 'danger'}
        />
      </div>

      {/* Monthly comparison */}
      {currMonth && prevMonth && (
        <div className="fade-in-2" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 24 }}>
          <div className="display" style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Monthly Comparison</div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 20 }}>{prevMonth.month} vs {currMonth.month}</div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
            <CompareRow label="Income" prev={prevMonth.income} curr={currMonth.income} good />
            <CompareRow label="Expenses" prev={prevMonth.expense} curr={currMonth.expense} good={false} />
          </div>

          <div style={{
            padding: '12px 16px', borderRadius: 8,
            background: expenseDiff > 0 ? 'var(--accent-red-dim)' : 'var(--accent-green-dim)',
            display: 'flex', alignItems: 'center', gap: 8, fontSize: 13,
            color: expenseDiff > 0 ? 'var(--accent-red)' : 'var(--accent-green)',
            fontWeight: 600,
          }}>
            {expenseDiff > 0 ? <TrendingUp size={15} /> : <TrendingDown size={15} />}
            Expenses {expenseDiff > 0 ? 'increased' : 'decreased'} by {fmt(Math.abs(expenseDiff))} ({Math.abs(expenseChangePct).toFixed(1)}%) compared to last month
          </div>
        </div>
      )}

      {/* Spending by category bar */}
      {categoryData.length > 0 && (
        <div className="fade-in-3" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 24 }}>
          <div className="display" style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Spending by Category</div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 20 }}>Top expense categories (all time)</div>

          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={categoryData.slice(0, 8)} layout="vertical" margin={{ top: 0, right: 12, left: 8, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
              <XAxis type="number" tickFormatter={(v) => `$${v}`} tick={{ fontSize: 11, fill: 'var(--text-secondary)' }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: 'var(--text-secondary)' }} axisLine={false} tickLine={false} width={90} />
              <Tooltip formatter={(v) => [fmt(v), 'Spent']} contentStyle={tooltipStyle} />
              <Bar dataKey="value" radius={[0, 4, 4, 0]} maxBarSize={18}>
                {categoryData.slice(0, 8).map((entry) => (
                  <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || '#888'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Top 3 categories list */}
      {categoryData.length > 0 && (
        <div className="fade-in-4" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 24 }}>
          <div className="display" style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Top Spending Categories</div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 16 }}>Where most of your money goes</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {categoryData.slice(0, 5).map((cat, i) => {
              const pct = expense > 0 ? (cat.value / expense) * 100 : 0;
              return (
                <div key={cat.name}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 18 }}>{CATEGORY_ICONS[cat.name]}</span>
                      <span style={{ fontSize: 13, fontWeight: 500 }}>{cat.name}</span>
                      {i === 0 && <span style={{ fontSize: 10, padding: '2px 6px', borderRadius: 99, background: 'var(--accent-red-dim)', color: 'var(--accent-red)', fontWeight: 700 }}>TOP</span>}
                    </div>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                      <span className="mono" style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{pct.toFixed(1)}%</span>
                      <span className="mono" style={{ fontSize: 13, fontWeight: 600 }}>{fmt(cat.value)}</span>
                    </div>
                  </div>
                  <div style={{ height: 4, background: 'var(--bg-elevated)', borderRadius: 99, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${pct}%`, background: CATEGORY_COLORS[cat.name], borderRadius: 99, transition: 'width 0.5s ease' }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {transactions.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)', fontSize: 14 }}>
          Add some transactions to see insights.
        </div>
      )}
    </div>
  );
}

function InsightCard({ icon: Icon, iconColor, label, value, sub, good, bad }) {
  return (
    <div style={{
      background: 'var(--bg-surface)', border: '1px solid var(--border)',
      borderRadius: 'var(--radius)', padding: 20,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: `${iconColor}22`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={15} color={iconColor} />
        </div>
        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</span>
      </div>
      <div className="display" style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em', color: good ? 'var(--accent-green)' : bad ? 'var(--accent-red)' : 'var(--text-primary)' }}>{value}</div>
      <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>{sub}</div>
    </div>
  );
}

function CompareRow({ label, prev, curr, good }) {
  const diff = curr - prev;
  const pct = prev > 0 ? (diff / prev) * 100 : 0;
  const improved = good ? diff > 0 : diff < 0;

  return (
    <div style={{ padding: 16, background: 'var(--bg-elevated)', borderRadius: 8 }}>
      <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>{label}</div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div className="mono" style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 2 }}>Previous</div>
          <div className="mono" style={{ fontSize: 14, fontWeight: 600 }}>{fmt(prev)}</div>
        </div>
        <div style={{ fontSize: 18, color: 'var(--text-muted)' }}>→</div>
        <div style={{ textAlign: 'right' }}>
          <div className="mono" style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 2 }}>Current</div>
          <div className="mono" style={{ fontSize: 14, fontWeight: 600 }}>{fmt(curr)}</div>
        </div>
      </div>
      <div style={{ marginTop: 8, fontSize: 11, color: improved ? 'var(--accent-green)' : 'var(--accent-red)', fontWeight: 600 }}>
        {diff >= 0 ? '+' : ''}{pct.toFixed(1)}% {improved ? '↑' : '↓'}
      </div>
    </div>
  );
}
