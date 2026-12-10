'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { txApi, categoriesApi } from '@/lib/api';
import { useAuth } from '@/hooks/useAuth';
import AppShell from '@/components/layout/AppShell';
import AddExpenseModal from '@/components/dashboard/AddExpenseModal';
import { MonthPicker } from '@/components/ui/DatePicker';
import { Select } from '@/components/ui/Select';
import {
  PlusGlyphIcon,
  TrashGlyphIcon,
  EditGlyphIcon,
  SearchGlyphIcon,
  ArrowUpGlyphIcon,
  ArrowDownGlyphIcon,
  CloseGlyphIcon,
  ForecastWaveIcon,
} from '@/components/ui/PremiumIcons';
import { InsightsTab } from './InsightsTab';

const PAY: Record<string, string> = {
  upi: 'UPI',
  card: 'Card',
  netbanking: 'Net Banking',
  cash: 'Cash',
  wallet: 'Wallet',
  other: 'Other',
};
const fmt = (n: number) =>
  '₹' + Math.abs(n).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function TransactionsPage() {
  const [activeTab, setActiveTab] = useState<'transactions' | 'insights'>('transactions');
  const { user, loading: authLoading } = useAuth();
  const [txs, setTxs] = useState<any[]>([]);
  const [cats, setCats] = useState<any[]>([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editTx, setEditTx] = useState<any>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [typeFilt, setTypeFilt] = useState('');
  const [catFilt, setCatFilt] = useState('');
  const [month, setMonth] = useState<string | undefined>(new Date().toISOString().slice(0, 7));
  const [page, setPage] = useState(1);
  const [summary, setSummary] = useState({ income: 0, expense: 0 });

  useEffect(() => {
    categoriesApi
      .list()
      .then((r) => setCats(r.data.data || []))
      .catch(() => {});
  }, []);

  const fetch = useCallback(async () => {
    setLoading(true);
    try {
      const p: any = { page, limit: 15, sortBy: 'date', sortOrder: 'DESC' };
      if (search) p.search = search;
      if (typeFilt) p.type = typeFilt;
      if (catFilt) p.categoryId = catFilt;
      if (month) p.month = month;
      const { data } = await txApi.list(p);
      setTxs(data.data.items || []);
      setMeta(data.data.meta || { total: 0, page: 1, totalPages: 1 });
      setSummary(data.data.summary || { income: 0, expense: 0 });
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [page, search, typeFilt, catFilt, month]);

  useEffect(() => {
    fetch();
  }, [fetch]);

  const handleDelete = async (id: string) => {
    await txApi.remove(id);
    setDeleteId(null);
    fetch();
  };

  const income = summary.income;
  const expense = summary.expense;
  const currentMonthStr = new Date().toISOString().slice(0, 7);
  const hasFilters = Boolean(search || typeFilt || catFilt || month !== currentMonthStr);

  if (authLoading || !user) return null;

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 py-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1 rounded-full border border-[var(--glass-border)] bg-[var(--surface)] p-1 shadow-sm">
              <button
                type="button"
                onClick={() => setActiveTab('transactions')}
                className={`rounded-full px-4 py-1.5 text-[14px] font-semibold transition-colors ${
                  activeTab === 'transactions'
                    ? 'bg-[var(--accent)] text-white'
                    : 'text-[var(--text2)] hover:text-[var(--text)]'
                }`}
              >
                Transactions
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('insights')}
                className={`rounded-full px-4 py-1.5 text-[14px] font-semibold transition-colors ${
                  activeTab === 'insights'
                    ? 'bg-[var(--accent)] text-white'
                    : 'text-[var(--text2)] hover:text-[var(--text)]'
                }`}
              >
                Insights
              </button>
            </div>
            {activeTab === 'transactions' && (
              <p className="text-[13px] text-[var(--text2)] mt-2">
                {meta.total} total transactions
              </p>
            )}
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_4px_16px_var(--accent-dim)]"
          >
            <PlusGlyphIcon size={14} /> Add Transaction
          </motion.button>
        </div>

        {activeTab === 'transactions' ? (
          <>
            {/* Summary cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
              {[
                {
                  label: month ? 'Monthly Income' : 'Total Income',
                  val: fmt(income),
                  color: 'var(--accent2)',
                  bg: 'var(--accent2-dim)',
                  icon: (
                    <span style={{ color: 'var(--accent2)', display: 'inline-flex' }}>
                      <ArrowUpGlyphIcon size={18} />
                    </span>
                  ),
                },
                {
                  label: month ? 'Monthly Expenses' : 'Total Expenses',
                  val: fmt(expense),
                  color: 'var(--accent3)',
                  bg: 'var(--accent3-dim)',
                  icon: (
                    <span style={{ color: 'var(--accent3)', display: 'inline-flex' }}>
                      <ArrowDownGlyphIcon size={18} />
                    </span>
                  ),
                },
                {
                  label: month ? 'Monthly Savings' : 'Net Savings',
                  val: fmt(income - expense),
                  color: income - expense >= 0 ? 'var(--accent2)' : 'var(--accent3)',
                  bg: 'var(--accent2-dim)',
                  icon: (
                    <span style={{ color: 'var(--accent2)', display: 'inline-flex' }}>
                      <ForecastWaveIcon size={18} />
                    </span>
                  ),
                },
              ].map((s) => (
                <div key={s.label} className="glass p-5">
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <div
                      className="flex h-9 w-9 items-center justify-center rounded-xl"
                      style={{ background: s.bg }}
                    >
                      {s.icon}
                    </div>
                    <span className="text-[13px] font-medium text-[var(--text2)]">{s.label}</span>
                  </div>
                  <div
                    className="text-[22px] font-bold tracking-tight"
                    style={{ color: s.color, fontVariantNumeric: 'tabular-nums' }}
                  >
                    {s.val}
                  </div>
                </div>
              ))}
            </div>

            {/* Unified Search & Filter Toolbar */}
            <div className="relative z-20 mb-4 rounded-[20px] border border-[var(--glass-border)] bg-[var(--surface)] p-3.5 shadow-[var(--shadow)]">
              <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-2.5">
                {/* Search Input */}
                <div className="relative flex flex-1 min-w-0 items-center h-[42px] rounded-xl border border-[var(--glass-border)] bg-[var(--glass)] px-3.5 focus-within:border-[var(--accent)] transition-colors">
                  <SearchGlyphIcon size={16} className="shrink-0 text-[var(--text3)] mr-2.5" />
                  <input
                    aria-label="Search transactions"
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setPage(1);
                    }}
                    placeholder="Search merchant or description…"
                    className="w-full h-full bg-transparent border-none outline-none shadow-none text-[14px] text-[var(--text)] placeholder:text-[var(--text3)] p-0"
                  />
                  {search && (
                    <button
                      type="button"
                      aria-label="Clear search"
                      onClick={() => {
                        setSearch('');
                        setPage(1);
                      }}
                      className="ml-2 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[var(--text3)] hover:bg-[var(--glass-strong)] hover:text-[var(--text)] transition-colors"
                    >
                      <CloseGlyphIcon size={13} />
                    </button>
                  )}
                </div>

                {/* Filter Controls (aligned 42px height, 12px radius) */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="min-w-[130px] flex-1 sm:flex-none">
                    <Select
                      value={typeFilt}
                      onChange={(v) => {
                        setTypeFilt(v);
                        setPage(1);
                      }}
                      options={[
                        { value: '', label: 'All types' },
                        { value: 'expense', label: 'Expense' },
                        { value: 'income', label: 'Income' },
                        { value: 'transfer', label: 'Transfer' },
                      ]}
                    />
                  </div>
                  <div className="min-w-[150px] flex-1 sm:flex-none">
                    <Select
                      value={catFilt}
                      onChange={(v) => {
                        setCatFilt(v);
                        setPage(1);
                      }}
                      options={[
                        { value: '', label: 'All categories' },
                        ...cats.map((c: any) => ({ value: c.id, label: c.name })),
                      ]}
                    />
                  </div>
                  <MonthPicker
                    value={month}
                    onChange={(v) => {
                      setMonth(v);
                      setPage(1);
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setMonth(month ? undefined : currentMonthStr);
                      setPage(1);
                    }}
                    className={`h-[42px] whitespace-nowrap rounded-[10px] border px-3.5 text-[13px] font-semibold transition-colors ${
                      !month
                        ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                        : 'border-[var(--glass-border)] bg-[var(--glass)] text-[var(--text2)] hover:text-[var(--text)]'
                    }`}
                  >
                    {!month ? 'All Time' : 'Show All Time'}
                  </button>

                  {hasFilters && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearch('');
                        setTypeFilt('');
                        setCatFilt('');
                        setMonth(currentMonthStr);
                        setPage(1);
                      }}
                      className="h-[42px] whitespace-nowrap rounded-[10px] border border-[var(--accent3-dim)] bg-[var(--accent3-dim)] px-3.5 text-[13px] font-semibold text-[var(--accent3)] hover:brightness-110 transition"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="rounded-[20px] border border-[var(--glass-border)] bg-[var(--surface)] shadow-[var(--shadow)] mb-6 overflow-x-auto">
              <div className="min-w-[680px]">
                <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_84px] gap-4 px-5 py-3 border-b border-[var(--glass-border)] text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--text3)]">
                  <span>Description</span>
                  <span>Category</span>
                  <span>Date</span>
                  <span>Payment</span>
                  <span className="text-right">Amount</span>
                  <span className="text-center">Actions</span>
                </div>

                {loading ? (
                  Array.from({ length: 6 }).map((_, i) => (
                    <div
                      key={i}
                      className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_84px] gap-4 px-5 py-3.5 border-b border-[var(--glass-border)] items-center"
                    >
                      {[200, 100, 80, 80, 80, 60].map((w, j) => (
                        <div key={j} className="skeleton" style={{ height: 14, width: w }} />
                      ))}
                    </div>
                  ))
                ) : txs.length === 0 ? (
                  <div className="py-16 px-5 text-center text-[var(--text3)]">
                    <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--glass-strong)] text-[var(--text2)]">
                      <ArrowUpGlyphIcon size={20} />
                    </div>
                    <p className="text-[15px] font-medium text-[var(--text2)]">
                      No transactions found
                    </p>
                    <p className="text-[13px] mt-1">Add your first transaction to get started</p>
                  </div>
                ) : (
                  txs.map((tx) => (
                    <div
                      key={tx.id}
                      className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_84px] gap-4 px-5 py-3.5 border-b border-[var(--glass-border)] last:border-b-0 items-center hover:bg-[var(--glass-hover)] transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                          style={{
                            background:
                              tx.type === 'income' ? 'var(--accent2-dim)' : 'var(--accent3-dim)',
                            color: tx.type === 'income' ? 'var(--accent2)' : 'var(--accent3)',
                          }}
                        >
                          {tx.type === 'income' ? (
                            <ArrowUpGlyphIcon size={16} />
                          ) : (
                            <ArrowDownGlyphIcon size={16} />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="text-[13.5px] font-semibold text-[var(--text)] truncate">
                            {tx.merchant || tx.description || 'Transaction'}
                          </div>
                          {tx.description && tx.merchant && (
                            <div className="text-[11.5px] text-[var(--text3)] mt-0.5 truncate">
                              {tx.description}
                            </div>
                          )}
                        </div>
                      </div>
                      <div>
                        {tx.category ? (
                          <span className="inline-flex items-center rounded-full bg-[var(--glass-strong)] px-2.5 py-1 text-[12px] font-medium text-[var(--text2)]">
                            {tx.category.name}
                          </span>
                        ) : (
                          <span className="text-[12px] text-[var(--text3)]">—</span>
                        )}
                      </div>
                      <div className="text-[13px] text-[var(--text2)]">
                        {new Date(tx.date).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </div>
                      <div className="text-[12.5px] text-[var(--text2)]">
                        {PAY[tx.paymentMethod] || tx.paymentMethod}
                      </div>
                      <div
                        className="text-right text-[14px] font-bold"
                        style={{
                          color: tx.type === 'income' ? 'var(--accent2)' : 'var(--accent3)',
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {tx.type === 'income' ? '+' : '-'}
                        {fmt(Number(tx.amount))}
                      </div>
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          type="button"
                          aria-label="Edit transaction"
                          onClick={() => {
                            setEditTx(tx);
                            setShowModal(true);
                          }}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--glass-border)] bg-[var(--glass)] text-[var(--text2)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                        >
                          <EditGlyphIcon size={13} />
                        </button>
                        <button
                          type="button"
                          aria-label="Delete transaction"
                          onClick={() => setDeleteId(tx.id)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--glass-border)] bg-[var(--glass)] text-[var(--text2)] hover:border-[var(--accent3)] hover:text-[var(--accent3)] transition-colors"
                        >
                          <TrashGlyphIcon size={13} />
                        </button>
                      </div>
                    </div>
                  ))
                )}

                {meta.totalPages > 1 && (
                  <div className="flex items-center justify-between px-5 py-3 border-t border-[var(--glass-border)]">
                    <span className="text-[13px] text-[var(--text2)]">
                      Showing {(meta.page - 1) * 15 + 1}–{Math.min(meta.page * 15, meta.total)} of{' '}
                      {meta.total}
                    </span>
                    <div className="flex gap-1.5">
                      {Array.from({ length: meta.totalPages }, (_, i) => i + 1).map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setPage(p)}
                          className={`h-8 w-8 rounded-lg text-[13px] transition-colors ${
                            p === page
                              ? 'bg-[var(--accent)] font-semibold text-white'
                              : 'bg-[var(--glass)] text-[var(--text2)] hover:text-[var(--text)]'
                          }`}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          <InsightsTab />
        )}
      </div>

      {/* Delete confirm */}
      <AnimatePresence>
        {deleteId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-[380px] rounded-[20px] border border-[var(--glass-border)] bg-[var(--surface)] p-7 shadow-2xl"
            >
              <h3 className="text-[17px] font-semibold text-[var(--text)] mb-2">
                Delete transaction?
              </h3>
              <p className="text-[14px] text-[var(--text2)] mb-5">This action cannot be undone.</p>
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setDeleteId(null)}
                  className="flex-1 rounded-full border border-[var(--glass-border)] bg-[var(--glass)] py-2.5 text-[14px] text-[var(--text)]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(deleteId)}
                  className="flex-1 rounded-full bg-[var(--accent3)] py-2.5 text-[14px] font-semibold text-white"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {showModal && (
        <AddExpenseModal
          onClose={() => {
            setShowModal(false);
            setEditTx(null);
          }}
          onSuccess={fetch}
          editData={editTx}
        />
      )}
    </AppShell>
  );
}
