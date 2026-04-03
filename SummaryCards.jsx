import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { fmt } from '../utils/helpers';

function Card({ label, value, sub, icon: Icon, color, dimColor, trend, delay = 0 }) {
  return (
    <div
      className={`fade-in-${delay}`}
      style={{
        background: 'var(--bg-surface)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        padding: '24px',
        position: 'relative',
        overflow: 'hidden',
        transition: 'border-color 0.2s, transform 0.2s, box-shadow 0.2s',
        cursor: 'default',
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = color; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 8px 32px ${dimColor}`; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
    >
      {/* Background glow */}
      <div style={{
        position: 'absolute', top: -40, right: -40,
        width: 120, height: 120, borderRadius: '50%',
        background: dimColor, filter: 'blur(40px)',
        pointerEvents: 'none',
      }} />

      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
        <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
          {label}
        </div>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: dimColor,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={16} color={color} />
        </div>
      </div>

      <div className="display" style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--text-primary)', marginBottom: 8 }}>
        {fmt(value)}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-secondary)' }}>
        {trend !== undefined && (
          <span style={{ color: trend >= 0 ? 'var(--accent-green)' : 'var(--accent-red)', fontWeight: 600 }}>
            {trend >= 0 ? '+' : ''}{trend}%
          </span>
        )}
        <span>{sub}</span>
      </div>
    </div>
  );
}

export default function SummaryCards({ income, expense, balance }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 16,
    }}>
      <Card
        label="Total Balance"
        value={balance}
        sub="Net position"
        icon={Wallet}
        color="var(--accent-blue)"
        dimColor="var(--accent-blue-dim)"
        trend={4.2}
        delay={1}
      />
      <Card
        label="Total Income"
        value={income}
        sub="This period"
        icon={TrendingUp}
        color="var(--accent-green)"
        dimColor="var(--accent-green-dim)"
        trend={8.1}
        delay={2}
      />
      <Card
        label="Total Expenses"
        value={expense}
        sub="This period"
        icon={TrendingDown}
        color="var(--accent-red)"
        dimColor="var(--accent-red-dim)"
        trend={-3.5}
        delay={3}
      />
    </div>
  );
}
