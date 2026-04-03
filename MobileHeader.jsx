import { useState } from 'react';
import { Menu, X, LayoutDashboard, ArrowLeftRight, Lightbulb } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function MobileHeader() {
  const [open, setOpen] = useState(false);
  const { activePage, setActivePage } = useStore();

  const items = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
    { id: 'insights', label: 'Insights', icon: Lightbulb },
  ];

  return (
    <>
      <header style={{
        display: 'none',
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 60,
        height: 60, background: 'var(--bg-surface)', borderBottom: '1px solid var(--border)',
        padding: '0 20px', alignItems: 'center', justifyContent: 'space-between',
      }} className="mobile-header">
        <div className="display" style={{ fontWeight: 700, fontSize: 16 }}>
          Fin<span style={{ color: 'var(--accent-green)' }}>Track</span>
        </div>
        <button onClick={() => setOpen(!open)} style={{ color: 'var(--text-primary)', display: 'flex' }}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      {open && (
        <div style={{
          position: 'fixed', top: 60, left: 0, right: 0, zIndex: 55,
          background: 'var(--bg-surface)', borderBottom: '1px solid var(--border)',
          padding: '12px 16px',
        }} className="mobile-nav">
          {items.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => { setActivePage(id); setOpen(false); }} style={{
              width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px',
              borderRadius: 8, fontSize: 14, fontWeight: activePage === id ? 600 : 400,
              color: activePage === id ? 'var(--text-primary)' : 'var(--text-secondary)',
              background: activePage === id ? 'var(--bg-hover)' : 'transparent',
              border: 'none', textAlign: 'left',
            }}>
              <Icon size={16} style={{ color: activePage === id ? 'var(--accent-green)' : 'inherit' }} />
              {label}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
