import { useEffect } from 'react';
import { useStore } from './store/useStore';
import Sidebar from './components/Sidebar';
import TransactionModal from './components/TransactionModal';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Insights from './pages/Insights';

export default function App() {
  const { darkMode, activePage } = useStore();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const pages = { dashboard: Dashboard, transactions: Transactions, insights: Insights };
  const Page = pages[activePage] || Dashboard;

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{
        marginLeft: 'var(--nav-w)',
        flex: 1,
        padding: '36px 36px 60px',
        maxWidth: 'calc(100vw - var(--nav-w))',
        overflowX: 'hidden',
      }}>
        <Page key={activePage} />
      </main>
      <TransactionModal />
    </div>
  );
}
