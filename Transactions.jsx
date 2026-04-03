import { useState } from 'react';
import { useStore } from '../store/useStore';
import { applyFilters, fmt, fmtDate, getMonthKey, getMonth } from '../utils/helpers';
import { CATEGORIES, CATEGORY_COLORS, CATEGORY_ICONS } from '../data/mockData';
import { Search, Plus, ArrowUpDown, Edit2, Trash2, ArrowUpRight, ArrowDownLeft, X, Download } from 'lucide-react';

function exportCSV(transactions) {
  const rows = [['Date', 'Description', 'Category', 'Type', 'Amount']];
  transactions.forEach((t) => rows.push([t.date, t.description, t.category, t.type, t.amount]));
  const csv = rows.map((r) => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = 'transactions.csv'; a.click();
  URL.revokeObjectURL(url);
}

export default function Transactions() {
  const { transactions, filters, setFilter, clearFilters, sort, setSort, role, openModal, deleteTransaction } = useStore();
  const [confirmDelete, setConfirmDelete] = useState(null);

  const months = [...new Set(transactions.map((t) => getMonthKey(t.date)))].sort().reverse();
  const filtered = applyFilters(transactions, filters, sort);
  const hasFilters = filters.search || filters.category !== 'all' || filters.type !== 'all' || filters.month !== 'all';

  const SortBtn = ({ field, label }) => (
    <button onClick={() => setSort(field)} style={{
      display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, fontWeight: 600,
      color: sort.field === field ? 'var(--accent-blue)' : 'var(--text-secondary)',
      letterSpacing: '0.06em', textTransform: 'uppercase', padding: '2px 0',
      background: 'none', border: 'none',
    }}>
      {label}
      <ArrowUpDown size={11} />
    </button>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Header */}
      <div className="fade-in" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <div className="display" style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em' }}>Transactions</div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
            {filtered.length} of {transactions.length} records
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={() => exportCSV(filtered)} style={{
            display: 'flex', alignItems: 'center', gap: 6, padding: '10px 16px',
            border: '1px solid var(--border)', borderRadius: 10, fontSize: 13, fontWeight: 600,
            color: 'var(--text-secondary)', background: 'var(--bg-surface)',
          }}>
            <Download size={14} /> Export
          </button>
          {role === 'admin' && (
            <button onClick={() => openModal({ type: 'add' })} style={{
              display: 'flex', alignItems: 'center', gap: 6, padding: '10px 16px',
              background: 'var(--accent-green)', color: '#0c0e14',
              borderRadius: 10, fontSize: 13, fontWeight: 700, border: 'none',
              boxShadow: '0 4px 16px rgba(0,229,160,0.25)',
            }}>
              <Plus size={15} /> Add Transaction
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="fade-in-1" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '16px 20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto auto auto auto', gap: 12, alignItems: 'center' }}>
          {/* Search */}
          <div style={{ position: 'relative' }}>
            <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              value={filters.search}
              onChange={(e) => setFilter('search', e.target.value)}
              placeholder="Search transactions..."
              style={{
                width: '100%', padding: '9px 12px 9px 34px',
                background: 'var(--bg-elevated)', border: '1px solid var(--border)',
                borderRadius: 8, color: 'var(--text-primary)', fontSize: 13, outline: 'none',
              }}
            />
          </div>

          {/* Category */}
          <select value={filters.category} onChange={(e) => setFilter('category', e.target.value)}
            style={{ padding: '9px 12px', background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text-primary)', fontSize: 13, minWidth: 140 }}>
            <option value="all">All Categories</option>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>

          {/* Type */}
          <select value={filters.type} onChange={(e) => setFilter('type', e.target.value)}
            style={{ padding: '9px 12px', background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text-primary)', fontSize: 13 }}>
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          {/* Month */}
          <select value={filters.month} onChange={(e) => setFilter('month', e.target.value)}
            style={{ padding: '9px 12px', background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text-primary)', fontSize: 13 }}>
            <option value="all">All Months</option>
            {months.map((m) => (
              <option key={m} value={m}>{getMonth(m + '-01')}</option>
            ))}
          </select>

          {/* Clear */}
          {hasFilters && (
            <button onClick={clearFilters} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--accent-red)', fontWeight: 600, padding: '9px 12px', borderRadius: 8, border: '1px solid var(--accent-red-dim)', background: 'var(--accent-red-dim)' }}>
              <X size={12} /> Clear
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="fade-in-2" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
        {/* Header */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: role === 'admin' ? '1.4fr 2fr 1.2fr 0.8fr 1fr 80px' : '1.4fr 2fr 1.2fr 0.8fr 1fr',
          gap: 12, padding: '12px 20px',
          background: 'var(--bg-elevated)', borderBottom: '1px solid var(--border)',
        }}>
          <SortBtn field="date" label="Date" />
          <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Description</span>
          <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Category</span>
          <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Type</span>
          <SortBtn field="amount" label="Amount" />
          {role === 'admin' && <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Actions</span>}
        </div>

        {/* Rows */}
        <div style={{ maxHeight: 520, overflowY: 'auto' }}>
          {filtered.length === 0 ? (
            <div style={{ padding: '48px 0', textAlign: 'center', color: 'var(--text-muted)', fontSize: 14 }}>
              No transactions match your filters.
            </div>
          ) : (
            filtered.map((tx, i) => (
              <div key={tx.id}
                style={{
                  display: 'grid',
                  gridTemplateColumns: role === 'admin' ? '1.4fr 2fr 1.2fr 0.8fr 1fr 80px' : '1.4fr 2fr 1.2fr 0.8fr 1fr',
                  gap: 12, padding: '13px 20px',
                  borderBottom: '1px solid var(--border)',
                  transition: 'background 0.12s',
                  alignItems: 'center',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-hover)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <div className="mono" style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{fmtDate(tx.date)}</div>
                <div style={{ fontSize: 13, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{tx.description}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: 14 }}>{CATEGORY_ICONS[tx.category]}</span>
                  <span style={{ fontSize: 12, color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{tx.category}</span>
                </div>
                <div>
                  <span style={{
                    fontSize: 11, fontWeight: 600, padding: '3px 8px', borderRadius: 99,
                    background: tx.type === 'income' ? 'var(--accent-green-dim)' : 'var(--accent-red-dim)',
                    color: tx.type === 'income' ? 'var(--accent-green)' : 'var(--accent-red)',
                    textTransform: 'capitalize',
                  }}>{tx.type}</span>
                </div>
                <div className="mono" style={{
                  fontSize: 13, fontWeight: 600,
                  color: tx.type === 'income' ? 'var(--accent-green)' : 'var(--accent-red)',
                  display: 'flex', alignItems: 'center', gap: 2,
                }}>
                  {tx.type === 'income' ? <ArrowUpRight size={12} /> : <ArrowDownLeft size={12} />}
                  {tx.type === 'income' ? '+' : '-'}{fmt(tx.amount)}
                </div>
                {role === 'admin' && (
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button onClick={() => openModal({ type: 'edit', transaction: tx })}
                      style={{ padding: 6, borderRadius: 6, color: 'var(--accent-blue)', background: 'var(--accent-blue-dim)', display: 'flex' }}>
                      <Edit2 size={13} />
                    </button>
                    <button onClick={() => setConfirmDelete(tx.id)}
                      style={{ padding: 6, borderRadius: 6, color: 'var(--accent-red)', background: 'var(--accent-red-dim)', display: 'flex' }}>
                      <Trash2 size={13} />
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Delete confirm */}
      {confirmDelete && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 200, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-strong)', borderRadius: 16, padding: 28, maxWidth: 360, width: '90%', textAlign: 'center' }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>🗑️</div>
            <div className="display" style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Delete Transaction?</div>
            <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 24 }}>This action cannot be undone.</div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setConfirmDelete(null)} style={{ flex: 1, padding: '11px 0', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg-elevated)', fontSize: 14, fontWeight: 600, color: 'var(--text-secondary)' }}>Cancel</button>
              <button onClick={() => { deleteTransaction(confirmDelete); setConfirmDelete(null); }} style={{ flex: 1, padding: '11px 0', borderRadius: 8, background: 'var(--accent-red)', color: '#fff', fontSize: 14, fontWeight: 700, border: 'none' }}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
