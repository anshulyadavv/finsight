'use client';

import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import {
  LedgerIcon,
  SparkPulseIcon,
  TargetVaultIcon,
  NetWorthLayersIcon,
  ForecastWaveIcon,
  ArrowRightLineIcon,
  type PremiumIconProps,
} from '@/components/ui/PremiumIcons';

interface CapabilityItem {
  id: string;
  title: string;
  shortDesc: string;
  tag: string;
  icon: React.ComponentType<PremiumIconProps>;
  detailHeading: string;
  detailBody: string;
  bullets: string[];
  routeLabel: string;
  routeHref: string;
  preview: React.ReactNode;
}

const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'transactions',
    title: 'Transactions & CSV Import',
    shortDesc: 'Record entries yourself or bring in bank CSV exports with editable categories.',
    tag: 'Manual & CSV',
    icon: LedgerIcon,
    detailHeading: 'Keep every transaction searchable and editable',
    detailBody:
      'Add income or expenses as they happen, or upload a CSV file exported from your bank. Filter by date, merchant, or category, and adjust details whenever something needs a second look.',
    bullets: [
      'Manual entry and bank CSV import (no automatic bank login required)',
      'Search, filter by month or category, and edit any entry',
      'Export your selected month back out when you need a copy',
    ],
    routeLabel: 'See how inputs work',
    routeHref: '/methodology',
    preview: (
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_14px_34px_-18px_rgba(15,23,42,0.12)]">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
          <span className="text-[12px] font-semibold text-slate-500">
            Recent transactions
          </span>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
            CSV + Manual
          </span>
        </div>
        <div className="space-y-2.5">
          {[
            { name: 'Monthly Salary', cat: 'Income', date: '01 Mar', amt: '+₹68,500', pos: true },
            { name: 'Freshmart Groceries', cat: 'Food', date: '04 Mar', amt: '−₹2,450', pos: false },
            { name: 'City Power & Water', cat: 'Utilities', date: '07 Mar', amt: '−₹3,120', pos: false },
            { name: 'Metro Transit Pass', cat: 'Travel', date: '09 Mar', amt: '−₹1,200', pos: false },
          ].map((row) => (
            <div
              key={row.name}
              className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/75 px-3.5 py-2.5"
            >
              <div>
                <p className="text-[13px] font-semibold text-slate-900">{row.name}</p>
                <p className="text-[11px] text-slate-500">
                  {row.cat} · {row.date}
                </p>
              </div>
              <span
                className={`text-[13px] font-bold ${
                  row.pos ? 'text-emerald-600' : 'text-slate-900'
                }`}
              >
                {row.amt}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'patterns',
    title: 'Spending & Pattern Prompts',
    shortDesc: 'Spot category shifts, recurring bills, and possible duplicates in one view.',
    tag: 'Review',
    icon: SparkPulseIcon,
    detailHeading: 'Prompts to help you take a closer look',
    detailBody:
      'As you record activity, Finsight highlights category changes, recurring charges, and entries that look like possible duplicates so you can review them with your own context.',
    bullets: [
      'Category spending breakdown across the month',
      'Recurring charge and anomaly prompts you can review or resolve',
      'Designed as starting points for review, not automated advice',
    ],
    routeLabel: 'Explore the dashboard preview',
    routeHref: '#preview',
    preview: (
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_14px_34px_-18px_rgba(15,23,42,0.12)] space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[12px] font-semibold text-indigo-600">
            Review prompts
          </span>
          <span className="text-[11px] text-slate-400">Monthly check</span>
        </div>
        <div className="rounded-xl border border-amber-200/80 bg-amber-50/70 p-3.5">
          <p className="text-[12px] font-bold text-amber-900 mb-1">Possible duplicate check</p>
          <p className="text-[12.5px] text-amber-800 leading-snug">
            Two entries of ₹649 for Streaming Service appeared within 24 hours. Review or dismiss if both are expected.
          </p>
        </div>
        <div className="rounded-xl border border-indigo-200/80 bg-indigo-50/70 p-3.5">
          <p className="text-[12px] font-bold text-indigo-900 mb-1">Category shift</p>
          <p className="text-[12.5px] text-indigo-800 leading-snug">
            Food spending is 14% higher than your prior month average.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 'goals',
    title: 'Savings Goals',
    shortDesc: 'Set targets, deadlines, and log contributions over time.',
    tag: 'Targets',
    icon: TargetVaultIcon,
    detailHeading: 'Keep specific savings targets in view',
    detailBody:
      'Create a goal with a target amount and deadline, log contributions as you set money aside, and follow your completion percentage and pace.',
    bullets: [
      'Track target amount, deadline, and recorded contributions',
      'See projected completion dates based on your contribution pace',
      'Support for shared goal contributors where needed',
    ],
    routeLabel: 'View goals preview below',
    routeHref: '#preview',
    preview: (
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_14px_34px_-18px_rgba(15,23,42,0.12)]">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h4 className="text-[17px] font-bold text-slate-900">Emergency Reserve</h4>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
            Dec 2026
          </span>
        </div>
        <div className="flex items-baseline justify-between mb-2">
          <span className="text-[22px] font-bold text-slate-900">₹1,35,000</span>
          <span className="text-[13px] font-medium text-slate-500">of ₹2,00,000</span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 mb-3">
          <div className="h-full w-[67.5%] rounded-full bg-indigo-600" />
        </div>
        <p className="text-[12px] text-slate-500">
          67.5% funded · Pace estimate updates as new contributions are recorded
        </p>
      </div>
    ),
  },
  {
    id: 'assets',
    title: 'Assets & Net Worth',
    shortDesc: 'Record accounts, investments, and liabilities in one place.',
    tag: 'Net Worth',
    icon: NetWorthLayersIcon,
    detailHeading: 'See your broader financial picture',
    detailBody:
      'Record bank balances, fixed deposits, stocks, property, or liabilities alongside your monthly cash flow to keep a running view of your net worth.',
    bullets: [
      'Separate tracking for assets, liabilities, and income sources',
      'Calculated net worth total that updates as you edit entries',
      'Works alongside your monthly spending and goals',
    ],
    routeLabel: 'View net worth preview',
    routeHref: '#preview',
    preview: (
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_14px_34px_-18px_rgba(15,23,42,0.12)]">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[12px] font-semibold text-slate-500">
            Net Worth
          </span>
          <NetWorthLayersIcon size={18} className="text-slate-500" />
        </div>
        <p className="text-[24px] font-bold tracking-tight text-slate-900 mb-4">₹11,40,000</p>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-emerald-50/70 border border-emerald-100 p-3">
            <p className="text-[11px] font-semibold text-emerald-800">Total Assets</p>
            <p className="text-[16px] font-bold text-emerald-900 mt-0.5">₹14,20,000</p>
          </div>
          <div className="rounded-xl bg-rose-50/70 border border-rose-100 p-3">
            <p className="text-[11px] font-semibold text-rose-800">Liabilities</p>
            <p className="text-[16px] font-bold text-rose-900 mt-0.5">₹2,80,000</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'forecasts',
    title: 'Cash Flow Forecasts',
    shortDesc: 'Review statistical estimates based on your recorded history.',
    tag: 'Estimates',
    icon: ForecastWaveIcon,
    detailHeading: 'Forward-looking estimates, clearly framed',
    detailBody:
      'Finsight looks at the income and expense history in your account to estimate upcoming monthly totals. When history is short or irregular, it falls back cleanly and labels estimates for what they are.',
    bullets: [
      'Estimates next-month income, expenses, and net cash flow',
      'Improves with more consistent recorded history',
      'Always presented as a planning aid, never as financial advice',
    ],
    routeLabel: 'Read forecast limits',
    routeHref: '#limits',
    preview: (
      <div className="rounded-2xl border border-slate-800 bg-[#0d1117] p-5 text-white shadow-[0_14px_34px_-18px_rgba(15,23,42,0.35)]">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[12px] font-semibold text-emerald-400">
            Cash flow forecast
          </span>
          <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] text-slate-300">
            Estimate only
          </span>
        </div>
        <p className="text-[14px] text-slate-300 mb-3">Projected net cash flow next month</p>
        <p className="text-[24px] font-bold text-emerald-400 mb-3">+₹24,800 est.</p>
        <p className="text-[12px] leading-relaxed text-slate-400">
          Calculated from recurring income and category averages. Actual results depend on your recorded activity.
        </p>
      </div>
    ),
  },
];

export default function PlatformExplorer() {
  const [selectedId, setSelectedId] = useState<string>(CAPABILITIES[0].id);
  const shouldReduceMotion = useReducedMotion();
  const active = CAPABILITIES.find((c) => c.id === selectedId) ?? CAPABILITIES[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
      {/* Left: Video-inspired expanding product pills (responds to BOTH hover & click) */}
      <div
        role="tablist"
        aria-label="Finsight capabilities"
        className="lg:col-span-5 flex flex-col gap-3"
      >
        {CAPABILITIES.map((item) => {
          const Icon = item.icon;
          const isSelected = item.id === active.id;
          return (
            <motion.button
              key={item.id}
              type="button"
              role="tab"
              layout={!shouldReduceMotion}
              aria-selected={isSelected}
              aria-controls={`capability-panel-${item.id}`}
              id={`capability-tab-${item.id}`}
              onMouseEnter={() => setSelectedId(item.id)}
              onFocus={() => setSelectedId(item.id)}
              onClick={() => setSelectedId(item.id)}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              className={`group relative w-full text-left rounded-[22px] border p-4 sm:p-5 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                isSelected
                  ? 'border-slate-300/90 bg-white shadow-[0_20px_44px_-18px_rgba(15,23,42,0.14)]'
                  : 'border-slate-200/70 bg-white/60 hover:bg-white/95 hover:border-slate-300/70'
              }`}
            >
              {isSelected && !shouldReduceMotion && (
                <motion.div
                  layoutId="activeCapabilityAccent"
                  className="absolute left-0 top-4 bottom-4 w-[3px] rounded-full bg-indigo-600"
                  transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                />
              )}

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-200 ${
                      isSelected
                        ? 'border-indigo-200 bg-indigo-50/90 text-indigo-600 shadow-sm'
                        : 'border-slate-200/80 bg-slate-50 text-slate-600 group-hover:text-slate-900'
                    }`}
                  >
                    <Icon size={19} />
                  </div>
                  <div>
                    <p className="text-[15.5px] font-semibold tracking-tight text-slate-900">
                      {item.title}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    aria-hidden="true"
                    className={`flex h-7 w-7 items-center justify-center rounded-full border text-[14px] font-medium transition-all duration-200 ${
                      isSelected
                        ? 'border-slate-900 bg-slate-900 text-white rotate-45'
                        : 'border-slate-200 bg-white text-slate-500 group-hover:border-slate-300'
                    }`}
                  >
                    +
                  </span>
                </div>
              </div>

              <AnimatePresence initial={false}>
                {isSelected && (
                  <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pt-3 pl-[54px] pr-2 text-[13.5px] leading-relaxed text-slate-600">
                      {item.shortDesc}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>

      {/* Right: Aesthetic Morphing Detail & Preview Panel */}
      <div className="lg:col-span-7 relative">
        <div className="relative overflow-hidden rounded-[30px] border border-slate-200/90 bg-gradient-to-br from-[#F4F7FB] via-[#F8FAFD] to-white p-6 sm:p-8 shadow-[0_24px_56px_-24px_rgba(15,23,42,0.12)]">
          {/* Subtle ambient 3D glass glow inside detail panel */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(129,140,248,0.14),transparent_70%)]"
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              role="tabpanel"
              id={`capability-panel-${active.id}`}
              aria-labelledby={`capability-tab-${active.id}`}
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 12, scale: 0.985, filter: 'blur(4px)' }
              }
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              exit={
                shouldReduceMotion
                  ? undefined
                  : { opacity: 0, y: -10, scale: 0.985, filter: 'blur(4px)' }
              }
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10"
            >
              <div className="mb-6">
                <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-tight text-slate-900 mb-3">
                  {active.detailHeading}
                </h3>
                <p className="text-[15.5px] leading-relaxed text-slate-600">
                  {active.detailBody}
                </p>
              </div>

              <ul className="space-y-2.5 mb-6">
                {active.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 text-[14px] text-slate-700">
                    <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                        <path d="M2.5 6.2L5 8.5L9.5 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mb-6">{active.preview}</div>

              <Link
                href={active.routeHref}
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-slate-900 hover:text-indigo-600 transition-colors"
              >
                {active.routeLabel} <ArrowRightLineIcon size={15} />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
