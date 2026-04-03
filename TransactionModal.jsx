import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useStore } from '../store/useStore';
import { CATEGORIES } from '../data/mockData';

export default function TransactionModal() {
  const { modal, closeModal, addTransaction, editTransaction } = useStore();
  const isEdit = modal?.type === 'edit';
  const tx = modal?.transaction;

  const [form, setForm] = useState({
    date: new Date().toISOString().split('T')[0],
    description: '',
    amount: '',
    category: 'Food & Dining',
    type: 'expense',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isEdit && tx) setForm({ date: tx.date, description: tx.description, amount: tx.amount, category: tx.category, type: tx.type });
  }, [isEdit, tx]);

  const set = (k, v) => { setForm((f) => ({ ...f, [k]: v })); setErrors((e) => ({ ...e, [k]: null })); };

  const validate = () => {
    const e = {};
    if (!form.description.trim()) e.description = 'Required';
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0) e.amount = 'Must be a positive number';
    if (!form.date) e.date = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    const data = { ...form, amount: Number(form.amount) };
    if (isEdit) editTransaction(tx.id, data);
    else addTransaction(data);
    closeModal();
  };

  if (!modal) return null;

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 200,
      background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 16,
    }} onClick={(e) => e.target === e.currentTarget && closeModal()}>
      <div style={{
        background: 'var(--bg-surface)', border: '1px solid var(--border-strong)',
        borderRadius: 16, padding: 28, width: '100%', maxWidth: 440,
        animation: 'scaleIn 0.2s ease',
        boxShadow: 'var(--shadow-lg)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <div className="display" style={{ fontSize: 18, fontWeight: 700 }}>
            {isEdit ? 'Edit Transaction' : 'New Transaction'}
          </div>
          <button onClick={closeModal} style={{ color: 'var(--text-secondary)', padding: 4, borderRadius: 6, display: 'flex' }}>
            <X size={18} />
          </button>
        </div>

        {/* Type toggle */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 20, background: 'var(--bg-elevated)', borderRadius: 8, padding: 4 }}>
          {['income', 'expense'].map((t) => (
            <button key={t} onClick={() => set('type', t)} style={{
              flex: 1, padding: '7px 0', borderRadius: 6, fontSize: 13, fontWeight: 600,
              background: form.type === t ? (t === 'income' ? 'var(--accent-green)' : 'var(--accent-red)') : 'transparent',
              color: form.type === t ? '#0c0e14' : 'var(--text-secondary)',
              transition: 'all 0.15s', textTransform: 'capitalize',
            }}>{t}</button>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Field label="Description" error={errors.description}>
            <input value={form.description} onChange={(e) => set('description', e.target.value)}
              placeholder="e.g. Grocery Store"
              style={inputStyle(errors.description)} />
          </Field>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <Field label="Amount (USD)" error={errors.amount}>
              <input type="number" value={form.amount} onChange={(e) => set('amount', e.target.value)}
                placeholder="0.00" min="0" step="0.01"
                style={inputStyle(errors.amount)} />
            </Field>
            <Field label="Date" error={errors.date}>
              <input type="date" value={form.date} onChange={(e) => set('date', e.target.value)}
                style={inputStyle(errors.date)} />
            </Field>
          </div>

          <Field label="Category">
            <select value={form.category} onChange={(e) => set('category', e.target.value)} style={inputStyle()}>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </Field>
        </div>

        <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
          <button onClick={closeModal} style={{
            flex: 1, padding: '11px 0', borderRadius: 8, fontSize: 14, fontWeight: 600,
            border: '1px solid var(--border)', color: 'var(--text-secondary)',
            background: 'var(--bg-elevated)',
          }}>Cancel</button>
          <button onClick={handleSubmit} style={{
            flex: 1, padding: '11px 0', borderRadius: 8, fontSize: 14, fontWeight: 600,
            background: form.type === 'income' ? 'var(--accent-green)' : 'var(--accent-red)',
            color: '#0c0e14', border: 'none',
          }}>
            {isEdit ? 'Save Changes' : 'Add Transaction'}
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children, error }) {
  return (
    <div>
      <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: 6 }}>{label}</label>
      {children}
      {error && <div style={{ fontSize: 11, color: 'var(--accent-red)', marginTop: 4 }}>{error}</div>}
    </div>
  );
}

const inputStyle = (err) => ({
  width: '100%', padding: '9px 12px',
  background: 'var(--bg-elevated)',
  border: `1px solid ${err ? 'var(--accent-red)' : 'var(--border)'}`,
  borderRadius: 8, color: 'var(--text-primary)', fontSize: 14,
  outline: 'none',
});
