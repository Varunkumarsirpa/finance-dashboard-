import { ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { fmt, fmtDate } from '../utils/helpers';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '../data/mockData';

export default function RecentTransactions({ transactions, onViewAll }) {
  const recent = transactions.slice(0, 6);

  if (!recent.length) {
    return (
      <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 24 }}>
        <div className="display" style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Recent Transactions</div>
        <div style={{ padding: '32px 0', textAlign: 'center', color: 'var(--text-muted)', fontSize: 14 }}>No transactions yet</div>
      </div>
    );
  }

  return (
    <div className="fade-in-5" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <div className="display" style={{ fontSize: 15, fontWeight: 700 }}>Recent Transactions</div>
        <button onClick={onViewAll} style={{ fontSize: 12, color: 'var(--accent-blue)', fontWeight: 600, padding: '4px 8px', borderRadius: 6, background: 'var(--accent-blue-dim)' }}>
          View All
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {recent.map((tx, i) => (
          <div key={tx.id} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '10px 8px', borderRadius: 8,
            transition: 'background 0.15s',
            animation: `fadeIn 0.3s ${i * 0.05}s ease both`,
          }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-hover)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <div style={{
              width: 36, height: 36, borderRadius: 10, flexShrink: 0,
              background: `${CATEGORY_COLORS[tx.category]}22`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 16,
            }}>
              {CATEGORY_ICONS[tx.category] || '💳'}
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {tx.description}
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>
                {tx.category} · {fmtDate(tx.date)}
              </div>
            </div>

            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <div className="mono" style={{
                fontSize: 13, fontWeight: 600,
                color: tx.type === 'income' ? 'var(--accent-green)' : 'var(--accent-red)',
                display: 'flex', alignItems: 'center', gap: 3,
              }}>
                {tx.type === 'income'
                  ? <ArrowUpRight size={13} />
                  : <ArrowDownLeft size={13} />}
                {tx.type === 'income' ? '+' : '-'}{fmt(tx.amount)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
