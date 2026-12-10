'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Logo from '@/components/ui/Logo';
import { useOnClickOutside } from '@/hooks/useOnClickOutside';
import {
  LedgerIcon,
  SparkPulseIcon,
  TargetVaultIcon,
  NetWorthLayersIcon,
  ForecastWaveIcon,
  BookMethodologyIcon,
  SupportBeaconIcon,
  BuildingOrgIcon,
  MailEnvelopeIcon,
  ShieldLockIcon,
  ArrowDiagonalIcon,
  ArrowRightLineIcon,
  type PremiumIconProps,
} from '@/components/ui/PremiumIcons';

type MenuGroupKey = 'platform' | 'planning' | 'resources';

interface NavLinkItem {
  label: string;
  description: string;
  href: string;
  icon: React.ComponentType<PremiumIconProps>;
}

const MENU_GROUPS: Record<
  MenuGroupKey,
  {
    label: string;
    heading: string;
    summary: string;
    columns: {
      title: string;
      items: NavLinkItem[];
    }[];
  }
> = {
  platform: {
    label: 'Platform',
    heading: 'Personal finance intelligence',
    summary: 'Organize the transactions, categories, and balances you choose to track.',
    columns: [
      {
        title: 'Core Tools',
        items: [
          {
            label: 'Transactions & CSV Import',
            description: 'Manual entry or bank CSV upload with editable categories.',
            href: '/#capabilities',
            icon: LedgerIcon,
          },
          {
            label: 'Spending & Pattern Prompts',
            description: 'Spot category shifts, recurring bills, and possible duplicates.',
            href: '/#capabilities',
            icon: SparkPulseIcon,
          },
        ],
      },
      {
        title: 'Visuals & Method',
        items: [
          {
            label: 'Dashboard Preview',
            description: 'Step-by-step look at cash flow, categories, and net worth.',
            href: '/#preview',
            icon: NetWorthLayersIcon,
          },
          {
            label: 'How Finsight Works',
            description: 'Read how inputs, summaries, and prompts are built.',
            href: '/methodology',
            icon: BookMethodologyIcon,
          },
        ],
      },
    ],
  },
  planning: {
    label: 'Planning',
    heading: 'Plan ahead with context',
    summary: 'Follow savings targets, net worth, and clearly labeled estimates.',
    columns: [
      {
        title: 'Goals & Net Worth',
        items: [
          {
            label: 'Savings Goals',
            description: 'Track target amounts, deadlines, and contributions.',
            href: '/#preview',
            icon: TargetVaultIcon,
          },
          {
            label: 'Assets & Liabilities',
            description: 'Keep a running view of your broader net worth.',
            href: '/#preview',
            icon: NetWorthLayersIcon,
          },
        ],
      },
      {
        title: 'Estimates & Access',
        items: [
          {
            label: 'Forecasts & Limits',
            description: 'Understand what statistical estimates can and cannot tell you.',
            href: '/#limits',
            icon: ForecastWaveIcon,
          },
          {
            label: 'Pricing & Beta Access',
            description: 'Clear information on what is available during beta.',
            href: '/pricing',
            icon: ShieldLockIcon,
          },
        ],
      },
    ],
  },
  resources: {
    label: 'Resources',
    heading: 'Help, support, and details',
    summary: 'Find answers, reach support, or review how your data is handled.',
    columns: [
      {
        title: 'Support',
        items: [
          {
            label: 'Help & Support',
            description: 'FAQs on CSV imports, anomaly prompts, and exports.',
            href: '/support',
            icon: SupportBeaconIcon,
          },
          {
            label: 'Contact Us',
            description: 'Reach out for account help or product feedback.',
            href: '/contact',
            icon: MailEnvelopeIcon,
          },
        ],
      },
      {
        title: 'Company & Legal',
        items: [
          {
            label: 'For Organizations',
            description: 'Learn about Finsight’s focus on personal finance.',
            href: '/enterprise',
            icon: BuildingOrgIcon,
          },
          {
            label: 'Privacy & Terms',
            description: 'Review how your account information is handled.',
            href: '/privacy',
            icon: ShieldLockIcon,
          },
        ],
      },
    ],
  },
};

export default function LandingNav() {
  const [openMenu, setOpenMenu] = useState<MenuGroupKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [overDark, setOverDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useOnClickOutside(navRef, () => {
    setOpenMenu(null);
  });

  // Merge with hero at top; transition to frosted glass bar on scroll and adapt over dark sections
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const darkSection = document.getElementById('limits');
      if (!darkSection) return;
      const rect = darkSection.getBoundingClientRect();
      setOverDark(rect.top <= 48 && rect.bottom >= 48);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleMouseEnterTrigger = (key: MenuGroupKey) => {
    clearCloseTimer();
    setOpenMenu(key);
  };

  const handleMouseLeaveHeader = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpenMenu(null);
    }, 140);
  };

  const handleMouseEnterPanel = () => {
    clearCloseTimer();
  };

  const activeGroup = openMenu ? MENU_GROUPS[openMenu] : null;
  const isGlassActive = scrolled || Boolean(openMenu) || mobileOpen;

  return (
    <header
      ref={navRef}
      onMouseLeave={handleMouseLeaveHeader}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div
        className={`border-b transition-all duration-300 ${
          overDark
            ? 'border-white/10 bg-[#0d1117]/75 backdrop-blur-2xl text-white shadow-[0_4px_24px_rgba(0,0,0,0.28)]'
            : isGlassActive
              ? 'border-slate-900/[0.06] bg-white/75 backdrop-blur-2xl text-slate-900 shadow-[0_1px_16px_rgba(15,23,42,0.04)]'
              : 'border-transparent bg-transparent text-slate-900 shadow-none'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-lg"
            onClick={() => {
              setOpenMenu(null);
              setMobileOpen(false);
            }}
          >
            <Logo variant={overDark ? 'dark' : 'light'} size="sm" />
          </Link>

          {/* Desktop hover-expanding triggers (transparent/glassy, never opaque white) */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {(Object.keys(MENU_GROUPS) as MenuGroupKey[]).map((key) => {
              const group = MENU_GROUPS[key];
              const isOpen = openMenu === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`nav-panel-${key}`}
                  onMouseEnter={() => handleMouseEnterTrigger(key)}
                  onFocus={() => handleMouseEnterTrigger(key)}
                  onClick={() => setOpenMenu((prev) => (prev === key ? null : key))}
                  className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[13.5px] font-medium tracking-tight transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    overDark
                      ? isOpen
                        ? 'bg-white/15 text-white'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                      : isOpen
                        ? 'bg-slate-900/[0.07] text-slate-950'
                        : 'text-slate-600 hover:bg-slate-900/[0.05] hover:text-slate-950'
                  }`}
                >
                  <span>{group.label}</span>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    aria-hidden="true"
                    className={`transition-transform duration-200 ${
                      isOpen
                        ? overDark
                          ? 'rotate-180 text-white'
                          : 'rotate-180 text-slate-900'
                        : overDark
                          ? 'text-slate-400'
                          : 'text-slate-400'
                    }`}
                  >
                    <path
                      d="M3 4.5L6 7.5L9 4.5"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              );
            })}
            <Link
              href="/pricing"
              onMouseEnter={() => {
                clearCloseTimer();
                setOpenMenu(null);
              }}
              className={`rounded-full px-3.5 py-2 text-[13.5px] font-medium tracking-tight transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                overDark
                  ? 'text-slate-300 hover:bg-white/10 hover:text-white'
                  : 'text-slate-600 hover:bg-slate-900/[0.05] hover:text-slate-950'
              }`}
            >
              Pricing
            </Link>
          </nav>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/login"
            onClick={() => setOpenMenu(null)}
            className={`hidden sm:inline-flex items-center rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
              overDark
                ? 'text-slate-200 hover:bg-white/10 hover:text-white'
                : 'text-slate-700 hover:bg-slate-900/[0.05] hover:text-slate-950'
            }`}
          >
            Log in
          </Link>
          <Link
            href="/register"
            onClick={() => setOpenMenu(null)}
            className={`inline-flex min-h-9 items-center whitespace-nowrap rounded-full px-5 py-2 text-[13.5px] font-semibold shadow-sm transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
              overDark
                ? 'bg-white text-slate-950 hover:bg-slate-200'
                : 'bg-slate-900 text-white hover:bg-indigo-600'
            }`}
          >
            Get Started
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex md:hidden h-9 w-9 items-center justify-center rounded-full border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
              overDark
                ? 'border-white/15 bg-white/10 text-white hover:bg-white/15'
                : 'border-slate-900/10 bg-white/50 text-slate-700 hover:bg-white/80'
            }`}
          >
            {mobileOpen ? (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M2.5 5H13.5M2.5 11H13.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
        </div>
      </div>

      {/* Desktop Hover Mega-Menu Sheet (sibling of bar so backdrop-blur works cleanly on the dropdown itself) */}
      <AnimatePresence>
        {activeGroup && openMenu && (
          <motion.div
            key={openMenu}
            id={`nav-panel-${openMenu}`}
            role="region"
            aria-label={`${activeGroup.label} menu`}
            onMouseEnter={handleMouseEnterPanel}
            initial={shouldReduceMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className={`hidden md:block absolute left-0 right-0 top-full border-t backdrop-blur-3xl rounded-b-[28px] transition-colors ${
              overDark
                ? 'border-white/10 bg-[#0d1117]/88 text-white shadow-[0_28px_60px_-18px_rgba(0,0,0,0.65)]'
                : 'border-slate-200/80 bg-white/85 text-slate-900 shadow-[0_28px_60px_-18px_rgba(15,23,42,0.16)]'
            }`}
          >
            <div className="mx-auto grid max-w-[1240px] grid-cols-12 gap-8 px-6 py-8">
              <div
                className={`col-span-4 pr-8 flex flex-col justify-between border-r ${
                  overDark ? 'border-white/10' : 'border-slate-900/[0.06]'
                }`}
              >
                <div>
                  <h3
                    className={`text-[20px] font-semibold tracking-tight mb-2 ${
                      overDark ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {activeGroup.heading}
                  </h3>
                  <p
                    className={`text-[14px] leading-relaxed ${
                      overDark ? 'text-slate-400' : 'text-slate-600'
                    }`}
                  >
                    {activeGroup.summary}
                  </p>
                </div>
                <div className="pt-5">
                  <Link
                    href="/register"
                    onClick={() => setOpenMenu(null)}
                    className={`inline-flex items-center gap-1.5 text-[13.5px] font-semibold transition-colors ${
                      overDark
                        ? 'text-white hover:text-emerald-400'
                        : 'text-slate-900 hover:text-indigo-600'
                    }`}
                  >
                    Create an account <ArrowRightLineIcon size={14} />
                  </Link>
                </div>
              </div>

              <div className="col-span-8 grid grid-cols-2 gap-8">
                {activeGroup.columns.map((col) => (
                  <div key={col.title}>
                    <p
                      className={`text-[12px] font-semibold mb-3 px-2 ${
                        overDark ? 'text-slate-400' : 'text-slate-400'
                      }`}
                    >
                      {col.title}
                    </p>
                    <div className="space-y-1.5">
                      {col.items.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.label}
                            href={item.href}
                            onClick={() => setOpenMenu(null)}
                            className={`group flex items-start gap-3.5 rounded-2xl p-2.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                              overDark ? 'hover:bg-white/[0.06]' : 'hover:bg-slate-900/[0.04]'
                            }`}
                          >
                            <div
                              className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                                overDark
                                  ? 'border-white/10 bg-white/[0.06] text-slate-200 group-hover:border-emerald-400/40 group-hover:text-emerald-400'
                                  : 'border-slate-900/[0.08] bg-slate-900/[0.03] text-slate-700 group-hover:border-indigo-500/30 group-hover:text-indigo-600'
                              }`}
                            >
                              <Icon size={18} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-1.5">
                                <p
                                  className={`text-[14px] font-semibold transition-colors ${
                                    overDark
                                      ? 'text-white group-hover:text-emerald-400'
                                      : 'text-slate-900 group-hover:text-indigo-600'
                                  }`}
                                >
                                  {item.label}
                                </p>
                                <ArrowDiagonalIcon
                                  size={12}
                                  className={`opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 ${
                                    overDark ? 'text-emerald-400' : 'text-indigo-600'
                                  }`}
                                />
                              </div>
                              <p
                                className={`text-[13px] leading-snug mt-0.5 ${
                                  overDark ? 'text-slate-400' : 'text-slate-500'
                                }`}
                              >
                                {item.description}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={`md:hidden border-t backdrop-blur-2xl max-h-[calc(100svh-4rem)] overflow-y-auto px-4 py-5 space-y-6 ${
              overDark
                ? 'border-white/10 bg-[#0d1117]/95 text-white'
                : 'border-slate-900/[0.06] bg-white/90 text-slate-900'
            }`}
          >
            {(Object.keys(MENU_GROUPS) as MenuGroupKey[]).map((key) => {
              const group = MENU_GROUPS[key];
              return (
                <div key={key} className="space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400 px-2">
                    {group.label}
                  </p>
                  <div className="space-y-1">
                    {group.columns.flatMap((c) => c.items).map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className={`flex items-start gap-3 rounded-xl px-2 py-2.5 ${
                            overDark ? 'hover:bg-white/5' : 'hover:bg-slate-900/[0.04]'
                          }`}
                        >
                          <div
                            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                              overDark
                                ? 'border-white/10 bg-white/5 text-slate-200'
                                : 'border-slate-900/[0.08] bg-slate-900/[0.03] text-slate-700'
                            }`}
                          >
                            <Icon size={16} />
                          </div>
                          <div>
                            <p className={`text-[14px] font-semibold ${overDark ? 'text-white' : 'text-slate-900'}`}>
                              {item.label}
                            </p>
                            <p className={`text-[12.5px] ${overDark ? 'text-slate-400' : 'text-slate-500'}`}>
                              {item.description}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            <div
              className={`border-t pt-4 flex flex-col gap-2.5 ${
                overDark ? 'border-white/10' : 'border-slate-200'
              }`}
            >
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className={`w-full rounded-full border py-2.5 text-center text-[14px] font-semibold ${
                  overDark ? 'border-white/20 text-white' : 'border-slate-300 text-slate-900'
                }`}
              >
                Log in
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileOpen(false)}
                className={`w-full rounded-full py-2.5 text-center text-[14px] font-semibold ${
                  overDark ? 'bg-white text-slate-950' : 'bg-slate-900 text-white'
                }`}
              >
                Create an account
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
