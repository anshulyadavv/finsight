'use client';

import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { api } from '@/lib/api';
import AppShell from '@/components/layout/AppShell';
import { Select } from '@/components/ui/Select';
import {
  UserGlyphIcon,
  LockGlyphIcon,
  BellGlyphIcon,
  CardGlyphIcon,
  ShieldLockIcon,
  ArrowRightLineIcon,
} from '@/components/ui/PremiumIcons';

type Tab = 'profile' | 'security' | 'notifications' | 'billing';

const CURRENCY_OPTIONS = [
  { value: 'INR', label: 'INR — Indian Rupee' },
  { value: 'USD', label: 'USD — US Dollar' },
  { value: 'EUR', label: 'EUR — Euro' },
  { value: 'GBP', label: 'GBP — British Pound' },
  { value: 'JPY', label: 'JPY — Japanese Yen' },
  { value: 'AUD', label: 'AUD — Australian Dollar' },
  { value: 'CAD', label: 'CAD — Canadian Dollar' },
  { value: 'SGD', label: 'SGD — Singapore Dollar' },
];

function Toast({ msg, type }: { msg: string; type: 'success' | 'error' }) {
  return (
    <motion.div
      role="status"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      className={`fixed bottom-6 right-6 z-[200] flex items-center gap-2.5 rounded-2xl px-4 py-3 text-[13.5px] font-medium text-white shadow-xl ${
        type === 'success' ? 'bg-emerald-600' : 'bg-rose-600'
      }`}
    >
      <span className="h-2 w-2 rounded-full bg-white" />
      <span>{msg}</span>
    </motion.div>
  );
}

export default function SettingsPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState<Tab>('profile');
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);
  const [name, setName] = useState(user?.name || '');
  const [curr, setCurr] = useState((user as any)?.currency || 'INR');
  const [curPw, setCurPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [conPw, setConPw] = useState('');
  const [emailN, setEmailN] = useState(true);
  const [pushN, setPushN] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const t = p.get('tab') as Tab;
    if (t && ['profile', 'security', 'notifications', 'billing'].includes(t)) {
      setTab(t);
    }
  }, []);

  useEffect(() => {
    if (user?.name) setName(user.name);
    if ((user as any)?.currency) setCurr((user as any).currency);
  }, [user]);

  const show = (msg: string, type: 'success' | 'error') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const saveProfile = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.patch('/users/profile', { name, currency: curr });
      show('Profile updated', 'success');
    } catch {
      show('Failed to update profile', 'error');
    } finally {
      setSaving(false);
    }
  };

  const savePw = async (e: FormEvent) => {
    e.preventDefault();
    if (newPw !== conPw) {
      show('Passwords do not match', 'error');
      return;
    }
    if (newPw.length < 8) {
      show('Password must be 8+ characters', 'error');
      return;
    }
    setSaving(true);
    try {
      await api.patch('/auth/change-password', { currentPassword: curPw, newPassword: newPw });
      setCurPw('');
      setNewPw('');
      setConPw('');
      show('Password updated', 'success');
    } catch (err: any) {
      show(err.response?.data?.message || 'Incorrect current password', 'error');
    } finally {
      setSaving(false);
    }
  };

  const saveNotif = async () => {
    setSaving(true);
    try {
      await api.patch('/users/profile', { notificationEmail: emailN, notificationPush: pushN });
      show('Preferences saved', 'success');
    } catch {
      show('Failed to save preferences', 'error');
    } finally {
      setSaving(false);
    }
  };

  const ITEMS = [
    { key: 'profile' as Tab, icon: UserGlyphIcon, label: 'Profile', desc: 'Name and currency' },
    { key: 'security' as Tab, icon: LockGlyphIcon, label: 'Security', desc: 'Password & access' },
    { key: 'notifications' as Tab, icon: BellGlyphIcon, label: 'Notifications', desc: 'Email & push alerts' },
    { key: 'billing' as Tab, icon: CardGlyphIcon, label: 'Plan', desc: 'Current access' },
  ];

  const initials =
    user?.name
      ?.split(' ')
      .map((n: string) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) || 'FS';

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="mb-7">
          <h1 className="text-[26px] sm:text-[30px] font-semibold tracking-tight text-[var(--text)]">
            Settings
          </h1>
          <p className="mt-1 text-[14px] text-[var(--text2)]">
            Manage your account details, security, and notification preferences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-5 items-start">
          {/* Sidebar Navigation */}
          <nav
            aria-label="Settings sections"
            className="rounded-[22px] border border-[var(--glass-border)] bg-[var(--surface)] p-2 shadow-[var(--shadow)]"
          >
            {ITEMS.map(({ key, icon: Icon, label, desc }) => {
              const active = tab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTab(key)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative w-full flex items-center gap-3 rounded-[14px] px-3 py-2.5 text-left transition-colors mb-1 last:mb-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                    active
                      ? 'bg-[var(--accent-dim)] text-[var(--text)]'
                      : 'text-[var(--text2)] hover:bg-[var(--glass-hover)] hover:text-[var(--text)]'
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      active
                        ? 'bg-[var(--accent)] text-white'
                        : 'bg-[var(--glass-strong)] text-[var(--text2)]'
                    }`}
                  >
                    <Icon size={17} />
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`text-[13.5px] font-semibold leading-tight ${
                        active ? 'text-[var(--text)]' : 'text-[var(--text)]'
                      }`}
                    >
                      {label}
                    </p>
                    <p className="text-[11.5px] text-[var(--text2)] mt-0.5 truncate">{desc}</p>
                  </div>
                </button>
              );
            })}
          </nav>

          {/* Content Panel */}
          <div className="rounded-[24px] border border-[var(--glass-border)] bg-[var(--surface)] p-6 sm:p-8 shadow-[var(--shadow)]">
            <AnimatePresence mode="wait">
              {tab === 'profile' && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                >
                  <h2 className="text-[19px] font-semibold tracking-tight text-[var(--text)]">
                    Profile information
                  </h2>
                  <p className="mt-1 text-[13.5px] text-[var(--text2)] mb-6">
                    Update your display name and default currency.
                  </p>

                  <div className="flex items-center gap-4 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] p-4 mb-6">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)] text-[15px] font-semibold text-white">
                      {initials}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[14.5px] font-semibold text-[var(--text)] truncate">
                        {user?.name}
                      </p>
                      <p className="text-[12.5px] text-[var(--text2)] truncate">{user?.email}</p>
                    </div>
                  </div>

                  <form onSubmit={saveProfile} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="settings-name"
                          className="block text-[13px] font-medium text-[var(--text2)] mb-1.5"
                        >
                          Full name
                        </label>
                        <input
                          id="settings-name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="w-full rounded-xl border border-[var(--glass-border)] bg-[var(--glass)] px-3.5 py-2.5 text-[14px] text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="settings-email"
                          className="block text-[13px] font-medium text-[var(--text2)] mb-1.5"
                        >
                          Email address
                        </label>
                        <input
                          id="settings-email"
                          value={user?.email || ''}
                          disabled
                          className="w-full rounded-xl border border-[var(--glass-border)] bg-[var(--glass)] px-3.5 py-2.5 text-[14px] text-[var(--text2)] opacity-60 cursor-not-allowed"
                        />
                      </div>
                    </div>

                    <div className="max-w-[260px] relative z-10">
                      <Select
                        label="Currency"
                        value={curr}
                        onChange={setCurr}
                        options={CURRENCY_OPTIONS}
                      />
                    </div>

                    <div className="pt-1">
                      <button
                        type="submit"
                        disabled={saving}
                        className="rounded-full bg-[var(--accent)] px-6 py-2.5 text-[14px] font-semibold text-white hover:brightness-110 transition disabled:opacity-60"
                      >
                        {saving ? 'Saving…' : 'Save changes'}
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}

              {tab === 'security' && (
                <motion.div
                  key="security"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                >
                  <h2 className="text-[19px] font-semibold tracking-tight text-[var(--text)]">
                    Security
                  </h2>
                  <p className="mt-1 text-[13.5px] text-[var(--text2)] mb-6">
                    Update your password and keep your account protected.
                  </p>

                  <div className="flex items-center gap-3 rounded-2xl border border-[var(--glass-border)] bg-[var(--accent2-dim)] p-4 mb-6">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent2)] text-white">
                      <ShieldLockIcon size={18} />
                    </div>
                    <div>
                      <p className="text-[13.5px] font-semibold text-[var(--text)]">
                        Password-based authentication
                      </p>
                      <p className="text-[12px] text-[var(--text2)]">
                        Use a strong password of at least 8 characters. Changing your password signs out active sessions.
                      </p>
                    </div>
                  </div>

                  <form onSubmit={savePw} className="space-y-4 max-w-[440px]">
                    {[
                      { id: 'cur-pw', label: 'Current password', val: curPw, set: setCurPw },
                      { id: 'new-pw', label: 'New password', val: newPw, set: setNewPw },
                      { id: 'con-pw', label: 'Confirm new password', val: conPw, set: setConPw },
                    ].map(({ id, label, val, set }) => (
                      <div key={id}>
                        <label
                          htmlFor={id}
                          className="block text-[13px] font-medium text-[var(--text2)] mb-1.5"
                        >
                          {label}
                        </label>
                        <input
                          id={id}
                          type="password"
                          value={val}
                          onChange={(e) => set(e.target.value)}
                          required
                          placeholder="••••••••"
                          className="w-full rounded-xl border border-[var(--glass-border)] bg-[var(--glass)] px-3.5 py-2.5 text-[14px] text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
                        />
                      </div>
                    ))}

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={saving}
                        className="rounded-full bg-[var(--accent)] px-6 py-2.5 text-[14px] font-semibold text-white hover:brightness-110 transition disabled:opacity-60"
                      >
                        {saving ? 'Updating…' : 'Update password'}
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}

              {tab === 'notifications' && (
                <motion.div
                  key="notifications"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                >
                  <h2 className="text-[19px] font-semibold tracking-tight text-[var(--text)]">
                    Notifications
                  </h2>
                  <p className="mt-1 text-[13.5px] text-[var(--text2)] mb-6">
                    Choose which alerts you want to receive.
                  </p>

                  <div className="divide-y divide-[var(--glass-border)]">
                    {[
                      {
                        id: 'notif-email',
                        label: 'Email notifications',
                        desc: 'Digests and budget or anomaly summaries via email',
                        value: emailN,
                        set: setEmailN,
                      },
                      {
                        id: 'notif-push',
                        label: 'Push notifications',
                        desc: 'In-browser alerts for anomalies and budget warnings',
                        value: pushN,
                        set: setPushN,
                      },
                    ].map(({ id, label, desc, value, set }) => (
                      <div key={id} className="flex items-center justify-between gap-4 py-4">
                        <div>
                          <p className="text-[14px] font-semibold text-[var(--text)]">{label}</p>
                          <p className="text-[12.5px] text-[var(--text2)] mt-0.5">{desc}</p>
                        </div>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={value}
                          aria-label={label}
                          onClick={() => set(!value)}
                          className={`relative h-6 w-11 shrink-0 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                            value ? 'bg-[var(--accent)]' : 'bg-[var(--glass-strong)]'
                          }`}
                        >
                          <span
                            className={`block h-[18px] w-[18px] rounded-full bg-white shadow transition-transform ${
                              value ? 'translate-x-[22px]' : 'translate-x-[3px]'
                            }`}
                          />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={saveNotif}
                      disabled={saving}
                      className="rounded-full bg-[var(--accent)] px-6 py-2.5 text-[14px] font-semibold text-white hover:brightness-110 transition disabled:opacity-60"
                    >
                      {saving ? 'Saving…' : 'Save preferences'}
                    </button>
                  </div>
                </motion.div>
              )}

              {tab === 'billing' && (
                <motion.div
                  key="billing"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                >
                  <h2 className="text-[19px] font-semibold tracking-tight text-[var(--text)]">
                    Plan &amp; access
                  </h2>
                  <p className="mt-1 text-[13.5px] text-[var(--text2)] mb-6">
                    Your current access level during beta.
                  </p>

                  <div className="rounded-2xl border border-[var(--glass-border)] bg-[var(--accent-dim)] p-6">
                    <p className="text-[12px] font-semibold text-[var(--accent)] mb-1">
                      Current access
                    </p>
                    <p className="text-[22px] font-semibold text-[var(--text)] mb-2">
                      Beta Access
                    </p>
                    <p className="text-[13.5px] text-[var(--text2)] leading-relaxed mb-4">
                      All available personal finance tools—transactions, spending summaries, goals, net worth, and forecasts—are enabled during beta. Paid plan pricing has not been published yet.
                    </p>
                    <Link
                      href="/pricing"
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--accent)] hover:underline underline-offset-4"
                    >
                      View pricing details <ArrowRightLineIcon size={14} />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
      <AnimatePresence>{toast && <Toast msg={toast.msg} type={toast.type} />}</AnimatePresence>
    </AppShell>
  );
}
