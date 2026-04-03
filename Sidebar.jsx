import { useStore } from '../store/useStore';
import { LayoutDashboard, ArrowLeftRight, Lightbulb, Sun, Moon, ChevronDown, Shield, Eye } from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'insights', label: 'Insights', icon: Lightbulb },
];

export default function Sidebar() {
  const { activePage, setActivePage, darkMode, toggleDarkMode, role, setRole } = useStore();

  return (
    <aside style={{
      width: 'var(--nav-w)',
      minHeight: '100vh',
      background: 'var(--bg-surface)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      padding: '0',
      position: 'fixed',
      left: 0, top: 0, bottom: 0,
      zIndex: 50,
    }}>
      {/* Logo */}
      <div style={{ padding: '28px 24px 24px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36,
            background: 'linear-gradient(135deg, var(--accent-green), var(--accent-blue))',
            borderRadius: 10,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ fontSize: 16 }}>₿</span>
          </div>
          <div>
            <div className="display" style={{ fontWeight: 700, fontSize: 16, letterSpacing: '-0.02em' }}>FinTrack</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.04em' }}>FINANCE OS</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ padding: '16px 12px', flex: 1 }}>
        <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', color: 'var(--text-muted)', padding: '0 12px', marginBottom: 8, textTransform: 'uppercase' }}>
          Menu
        </div>
        {navItems.map(({ id, label, icon: Icon }) => {
          const active = activePage === id;
          return (
            <button
              key={id}
              onClick={() => setActivePage(id)}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                padding: '10px 12px', borderRadius: 'var(--radius-sm)',
                fontSize: 14, fontWeight: active ? 600 : 400,
                color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                background: active ? 'var(--bg-hover)' : 'transparent',
                border: active ? '1px solid var(--border)' : '1px solid transparent',
                marginBottom: 2,
                transition: 'all 0.15s',
                textAlign: 'left',
              }}
            >
              <Icon size={16} style={{ color: active ? 'var(--accent-green)' : 'inherit', flexShrink: 0 }} />
              {label}
              {active && (
                <div style={{ marginLeft: 'auto', width: 6, height: 6, borderRadius: '50%', background: 'var(--accent-green)' }} />
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom controls */}
      <div style={{ padding: '16px 12px', borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {/* Role switcher */}
        <div>
          <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', color: 'var(--text-muted)', padding: '0 4px', marginBottom: 6, textTransform: 'uppercase' }}>Role</div>
          <div style={{ position: 'relative' }}>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{
                width: '100%', padding: '8px 32px 8px 36px',
                background: 'var(--bg-elevated)', border: '1px solid var(--border)',
                borderRadius: 'var(--radius-sm)', color: 'var(--text-primary)',
                fontSize: 13, fontWeight: 500, appearance: 'none',
                cursor: 'pointer',
              }}
            >
              <option value="admin">Admin</option>
              <option value="viewer">Viewer</option>
            </select>
            <div style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', display: 'flex' }}>
              {role === 'admin' ? <Shield size={14} color="var(--accent-amber)" /> : <Eye size={14} color="var(--accent-blue)" />}
            </div>
            <ChevronDown size={13} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--text-muted)' }} />
          </div>
          <div style={{
            marginTop: 6, padding: '4px 8px', borderRadius: 4,
            background: role === 'admin' ? 'var(--accent-amber-dim)' : 'var(--accent-blue-dim)',
            fontSize: 11, color: role === 'admin' ? 'var(--accent-amber)' : 'var(--accent-blue)',
            fontWeight: 500,
          }}>
            {role === 'admin' ? '✦ Can add & edit transactions' : '◎ Read-only access'}
          </div>
        </div>

        {/* Dark mode */}
        <button
          onClick={toggleDarkMode}
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '8px 12px', borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border)', background: 'var(--bg-elevated)',
            color: 'var(--text-secondary)', fontSize: 13, fontWeight: 500,
            transition: 'all 0.15s',
          }}
        >
          {darkMode ? <Sun size={14} /> : <Moon size={14} />}
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
      </div>
    </aside>
  );
}
