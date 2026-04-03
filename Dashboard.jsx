import { useStore } from '../store/useStore';
import { computeSummary, groupByMonth, groupByCategory } from '../utils/helpers';
import SummaryCards from '../components/SummaryCards';
import { BalanceTrendChart, IncomeExpenseChart, CategoryPieChart } from '../components/Charts';
import RecentTransactions from '../components/RecentTransactions';
import { Plus } from 'lucide-react';

export default function Dashboard() {
  const { transactions, role, openModal, setActivePage } = useStore();
  const { income, expense, balance } = computeSummary(transactions);
  const monthlyData = groupByMonth(transactions);
  const categoryData = groupByCategory(transactions);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Header */}
      <div className="fade-in" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <div className="display" style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em' }}>Overview</div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
            Your financial snapshot · All time
          </div>
        </div>
        {role === 'admin' && (
          <button
            onClick={() => openModal({ type: 'add' })}
            style={{
              display: 'flex', alignItems: 'center', gap: 6, padding: '10px 18px',
              background: 'var(--accent-green)', color: '#0c0e14',
              borderRadius: 10, fontSize: 13, fontWeight: 700, border: 'none',
              boxShadow: '0 4px 16px rgba(0,229,160,0.25)',
              transition: 'opacity 0.15s, transform 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.opacity = '0.9'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'none'; }}
          >
            <Plus size={15} /> Add Transaction
          </button>
        )}
      </div>

      {/* Summary cards */}
      <SummaryCards income={income} expense={expense} balance={balance} />

      {/* Charts row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <BalanceTrendChart data={monthlyData} />
        <IncomeExpenseChart data={monthlyData} />
      </div>

      {/* Bottom row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 16 }}>
        <CategoryPieChart data={categoryData} />
        <RecentTransactions transactions={transactions} onViewAll={() => setActivePage('transactions')} />
      </div>
    </div>
  );
}
