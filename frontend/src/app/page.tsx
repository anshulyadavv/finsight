'use client';

import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import Link from 'next/link';
import Logo from '@/components/ui/Logo';
import LandingNav from '@/components/layout/LandingNav';
import LandingFooter from '@/components/layout/LandingFooter';
import PlatformExplorer from '@/components/landing/PlatformExplorer';
import {
  LedgerIcon,
  SparkPulseIcon,
  TargetVaultIcon,
  NetWorthLayersIcon,
  ForecastWaveIcon,
  ShieldLockIcon,
  SlidersTuneIcon,
  CompassEstimateIcon,
  ArrowRightLineIcon,
} from '@/components/ui/PremiumIcons';
import {
  TotalBalanceCard,
  IncomeExpenseCard,
  RevenueFlowCard,
  ExpenseSplitCard,
} from '@/components/dashboard/EtherealCards';

const mockSummary = {
  totalBalance: 284320,
  monthlyIncome: 68500,
  monthlyExpenses: 42180,
  trends: { income: { value: 12.4 }, expenses: { value: -5.2 } },
};

const mockMoneyFlow = [
  { label: 'Week 1', income: 15000, expenses: 8000 },
  { label: 'Week 2', income: 18000, expenses: 9500 },
  { label: 'Week 3', income: 20000, expenses: 14000 },
  { label: 'Week 4', income: 15500, expenses: 10680 },
];

const mockOverview = {
  categories: [
    { name: 'Amenities', percentage: 40, amount: 16872 },
    { name: 'Food', percentage: 25, amount: 10545 },
    { name: 'Utilities', percentage: 20, amount: 8436 },
    { name: 'Travel', percentage: 15, amount: 6327 },
  ],
};

type ParallaxCardData = {
  id: number;
  position: React.CSSProperties;
  depth: number;
  delay: number;
  content: React.ReactNode;
};

const PARALLAX_CARDS: ParallaxCardData[] = [
  {
    id: 1,
    position: { left: '3%', top: '4%' },
    depth: 0.035,
    delay: 0,
    content: (
      <div className="w-[214px] rounded-[24px] border border-white/90 bg-white/88 p-5 shadow-[0_24px_48px_-14px_rgba(15,23,42,0.11),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl">
        <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
          Total balance
        </p>
        <p className="mb-2 text-[24px] font-bold leading-none tracking-tight text-slate-900">
          ₹2,84,320
        </p>
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <span className="text-[11px] font-semibold text-emerald-600">+12.4% vs last mo</span>
        </div>
        <div className="mt-4 flex h-9 items-end gap-1">
          {[38, 55, 42, 70, 52, 80, 65, 90, 58, 84, 72, 96].map((height, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm bg-indigo-500/20"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 2,
    position: { right: '3%', top: '7%' },
    depth: 0.055,
    delay: 0.1,
    content: (
      <div className="w-[188px] rounded-[24px] border border-white/90 bg-white/88 p-5 shadow-[0_24px_48px_-14px_rgba(15,23,42,0.11),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl">
        <div className="mb-2.5 flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <ForecastWaveIcon size={15} />
          </span>
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
            Income
          </span>
        </div>
        <p className="text-[21px] font-bold tracking-tight text-slate-900">₹68,500</p>
        <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div className="h-full w-[78%] rounded-full bg-emerald-500" />
        </div>
      </div>
    ),
  },
  {
    id: 3,
    position: { left: '9%', top: '42%' },
    depth: 0.065,
    delay: 0.16,
    content: (
      <div className="w-[198px] rounded-[24px] border border-white/90 bg-white/88 p-5 shadow-[0_24px_48px_-14px_rgba(15,23,42,0.11),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl">
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
          Recent activity
        </p>
        {[
          { name: 'Groceries', amount: '−₹2,450', positive: false },
          { name: 'Salary', amount: '+₹68,500', positive: true },
          { name: 'Utilities', amount: '−₹3,120', positive: false },
        ].map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between border-b border-slate-100 py-1.5 last:border-0"
          >
            <span className="text-xs font-semibold text-slate-700">{item.name}</span>
            <span
              className={`text-[11px] font-bold ${
                item.positive ? 'text-emerald-600' : 'text-slate-900'
              }`}
            >
              {item.amount}
            </span>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 4,
    position: { right: '1%', top: '44%' },
    depth: 0.08,
    delay: 0.24,
    content: (
      <div className="w-[186px] rounded-[24px] border border-slate-700/80 bg-[#0d1117]/95 p-5 shadow-[0_24px_48px_-14px_rgba(15,23,42,0.28)] backdrop-blur-2xl">
        <div className="mb-2.5 text-emerald-400">
          <ForecastWaveIcon size={17} />
        </div>
        <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
          Forecast
        </p>
        <p className="text-[14px] font-semibold tracking-tight text-white">Next month net</p>
        <p className="mt-1 text-[13px] font-bold tracking-tight text-emerald-400">+₹9,200 est.</p>
      </div>
    ),
  },
  {
    id: 5,
    position: { left: '2%', bottom: '4%' },
    depth: 0.04,
    delay: 0.12,
    content: (
      <div className="w-[188px] rounded-[24px] border border-white/90 bg-white/88 p-5 shadow-[0_24px_48px_-14px_rgba(15,23,42,0.11),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl">
        <div className="mb-2.5 flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-700">
            <LedgerIcon size={15} />
          </span>
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
            Expenses
          </span>
        </div>
        <p className="text-[21px] font-bold tracking-tight text-slate-900">₹42,180</p>
      </div>
    ),
  },
  {
    id: 6,
    position: { right: '7%', bottom: '6%' },
    depth: 0.045,
    delay: 0.2,
    content: (
      <div className="w-[198px] rounded-[24px] border border-white/90 bg-white/88 p-5 shadow-[0_24px_48px_-14px_rgba(15,23,42,0.11),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl">
        <div className="mb-2.5 flex items-center gap-2">
          <span className="text-indigo-600">
            <SparkPulseIcon size={16} />
          </span>
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-indigo-600">
            Pattern prompt
          </span>
        </div>
        <p className="text-[13px] font-medium leading-snug text-slate-700">
          Review <span className="font-semibold text-slate-900">2 recurring bills</span> due next week.
        </p>
      </div>
    ),
  },
];

function FloatingCard({
  card,
  mouseX,
  mouseY,
  reduceMotion,
}: {
  card: ParallaxCardData;
  mouseX: ReturnType<typeof useSpring>;
  mouseY: ReturnType<typeof useSpring>;
  reduceMotion: boolean;
}) {
  const x = useTransform(mouseX, (value) => value * card.depth);
  const y = useTransform(mouseY, (value) => value * card.depth);
  return (
    <motion.div
      className="pointer-events-none absolute select-none"
      style={card.position}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.92, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { delay: 0.22 + card.delay, type: 'spring', stiffness: 100, damping: 20 }
      }
    >
      <motion.div style={{ x: reduceMotion ? 0 : x, y: reduceMotion ? 0 : y }}>
        {card.content}
      </motion.div>
    </motion.div>
  );
}

export default function LandingPage() {
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Smooth scroll-linked drift for the softly lit 3D glass slabs
  const slabY1 = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const slabY2 = useTransform(scrollYProgress, [0, 1], [0, 50]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 30, damping: 25, mass: 0.8 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 30, damping: 25, mass: 0.8 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    mouseX.set(event.clientX - window.innerWidth / 2);
    mouseY.set(event.clientY - window.innerHeight / 2);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="min-h-screen bg-[#EDF1F7] text-slate-900 font-sans overflow-x-clip selection:bg-indigo-200 selection:text-indigo-950 relative"
    >
      <LandingNav />

      {/* ── 1. Hero Section (Spacious pale blue-grey + soft ambient light + left-aligned copy + right parallax stage) ── */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-gradient-to-br from-[#E6ECF6] via-[#EFF3F9] to-[#F8FAFD] pt-24 sm:pt-28 pb-14 sm:pb-20"
      >
        {/* Subtle seamless ambient radial glow (no boxy/bordered background blocks) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.div
            style={{ y: shouldReduceMotion ? 0 : slabY1 }}
            className="absolute -top-32 right-[4%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(199,210,254,0.38)_0%,rgba(224,231,255,0.16)_45%,transparent_72%)]"
          />
          <motion.div
            style={{ y: shouldReduceMotion ? 0 : slabY2 }}
            className="absolute -bottom-32 -left-24 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(167,243,208,0.28)_0%,transparent_70%)]"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center min-h-[min(600px,calc(100svh-8.5rem))]">
            {/* Left-aligned hero copy */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 relative z-20"
            >
              <h1 className="text-[clamp(2.3rem,4.4vw,3.6rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-slate-900 mb-5 max-w-[580px]">
                Make sense of your money,{' '}
                <span className="text-slate-500">on your terms.</span>
              </h1>

              <p className="text-[16px] sm:text-[17.5px] leading-[1.65] text-slate-600 max-w-[540px] mb-8">
                Finsight is a personal finance platform for making sense of the information you choose to track. Record transactions, review spending, set savings goals, and keep your assets and liabilities in one clear view.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-7">
                <Link
                  href="/register"
                  style={{ ['--cta-hover-bg' as string]: '#4f46e5' }}
                  className="cta-sweep inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full bg-slate-900 px-7 text-[15px] font-semibold text-white shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  Create an account
                </Link>
                <Link
                  href="#preview"
                  className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-slate-300/90 bg-white/90 px-7 text-[15px] font-semibold text-slate-900 hover:border-slate-400/80 hover:bg-slate-50/90 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  See the dashboard <ArrowRightLineIcon size={15} className="text-slate-500" />
                </Link>
              </div>

              <p className="text-[13px] text-slate-500">
                Manual entry and CSV import—no automatic bank linking required.
              </p>
            </motion.div>

            {/* Right visual stage: Floating parallax cards framing the hero */}
            <div
              aria-hidden="true"
              className="hidden lg:block lg:col-span-6 relative h-[480px] xl:h-[520px] pointer-events-none"
            >
              {PARALLAX_CARDS.map((card) => (
                <FloatingCard
                  key={card.id}
                  card={card}
                  mouseX={smoothMouseX}
                  mouseY={smoothMouseY}
                  reduceMotion={Boolean(shouldReduceMotion)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Credibility Markers & How It Works ── */}
      <section
        id="how-it-works"
        className="bg-gradient-to-b from-[#F8FAFD] via-[#F9FBFE] to-white py-16 sm:py-24 px-4 sm:px-6"
      >
        <div className="mx-auto max-w-[1240px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
            {[
              {
                icon: LedgerIcon,
                title: 'Manual & CSV import',
                desc: 'Add transactions yourself or upload bank CSV exports.',
              },
              {
                icon: SlidersTuneIcon,
                title: 'Editable records',
                desc: 'Search, filter, and adjust categories or amounts anytime.',
              },
              {
                icon: ShieldLockIcon,
                title: 'No bank credentials needed',
                desc: 'Finsight works only with the information you add.',
              },
              {
                icon: CompassEstimateIcon,
                title: 'Clearly labeled estimates',
                desc: 'Forecasts are planning aids based on your recorded history.',
              },
            ].map((marker, idx) => {
              const Icon = marker.icon;
              return (
                <motion.div
                  key={marker.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-[22px] border border-slate-200/80 bg-white/90 p-5 sm:p-6 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.08)]"
                >
                  <div className="mb-3.5 flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50 text-slate-800">
                    <Icon size={20} />
                  </div>
                  <h2 className="text-[15.5px] font-semibold text-slate-900 mb-1">{marker.title}</h2>
                  <p className="text-[13.5px] leading-relaxed text-slate-600">{marker.desc}</p>
                </motion.div>
              );
            })}
          </div>

          <div className="max-w-[660px] mb-10">
            <h2 className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold tracking-tight leading-tight text-slate-900 mb-3">
              From raw activity{' '}
              <span className="text-slate-500">to a clearer next step.</span>
            </h2>
            <p className="text-[16px] text-slate-600 leading-relaxed">
              You decide what goes into Finsight. Once your activity is in place, the platform helps you organize it and spot patterns.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                n: '01',
                title: 'Add your activity',
                body: 'Enter transactions as they happen or import a CSV exported from your bank. Bank accounts do not connect automatically at this time.',
              },
              {
                n: '02',
                title: 'Review spending and patterns',
                body: 'See income, expenses, and category totals side by side. Filter your activity and review prompts for recurring bills or possible duplicates.',
              },
              {
                n: '03',
                title: 'Use summaries as context',
                body: 'Set savings goals, record assets and liabilities, and check forecasts as one more input when making personal financial decisions.',
              },
            ].map((step, idx) => (
              <motion.div
                key={step.n}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-[24px] border border-slate-200/90 bg-white p-6 sm:p-7 shadow-[0_10px_28px_-18px_rgba(15,23,42,0.08)]"
              >
                <p className="text-[12px] font-bold text-indigo-600 mb-3">{step.n}</p>
                <h3 className="text-[19px] font-semibold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-[14.5px] text-slate-600 leading-relaxed">{step.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Interactive Platform Capabilities Explorer (Hover + Click responsive) ── */}
      <section
        id="capabilities"
        className="bg-gradient-to-b from-white via-white to-[#F6F8FC] py-16 sm:py-24 px-4 sm:px-6 scroll-mt-20"
      >
        <div className="mx-auto max-w-[1240px]">
          <div className="max-w-[680px] mb-12">
            <h2 className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold tracking-tight leading-tight text-slate-900 mb-3">
              Built around what you actually track.
            </h2>
            <p className="text-[16px] text-slate-600 leading-relaxed">
              Hover or select an area below to see how Finsight organizes transactions, highlights patterns, and tracks goals and net worth.
            </p>
          </div>

          <PlatformExplorer />
        </div>
      </section>

      {/* ── 4. Deliberate Dashboard Preview Sequence ── */}
      <section
        id="preview"
        className="bg-gradient-to-b from-[#F6F8FC] via-[#EDF1F7] to-white py-16 sm:py-24 px-4 sm:px-6 scroll-mt-20"
      >
        <div className="mx-auto max-w-[1240px]">
          <div className="max-w-[680px] mb-12">
            <h2 className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold tracking-tight leading-tight text-slate-900 mb-3">
              The dashboard,{' '}
              <span className="text-slate-500">step by step.</span>
            </h2>
            <p className="text-[16px] text-slate-600 leading-relaxed">
              See how balance and cash flow, spending categories, and goals &amp; net worth fit together inside the app.
            </p>
          </div>

          <div className="space-y-8">
            {/* Step A: Balance & Cash Flow */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[28px] border border-slate-200/90 bg-white p-4 sm:p-7 shadow-[0_20px_50px_-26px_rgba(15,23,42,0.16)]"
            >
              <div className="mb-5 px-1">
                <h3 className="text-[18px] font-semibold text-slate-900">
                  Monthly balance, income, and expenses
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="md:col-span-2">
                  <TotalBalanceCard summary={mockSummary} loading={false} readOnly animateEntrance={false} />
                </div>
                <div className="flex flex-col gap-4">
                  <IncomeExpenseCard type="income" summary={mockSummary} loading={false} animateEntrance={false} />
                  <IncomeExpenseCard type="expense" summary={mockSummary} loading={false} animateEntrance={false} />
                </div>
              </div>

              <RevenueFlowCard moneyFlow={mockMoneyFlow} loading={false} animateEntrance={false} />
            </motion.div>

            {/* Step B & C: Spending Categories + Goals & Net Worth */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-6 rounded-[28px] border border-slate-200/90 bg-white p-4 sm:p-6 shadow-sm flex flex-col justify-between"
              >
                <div className="mb-4 px-1">
                  <h3 className="text-[18px] font-semibold text-slate-900">
                    Where the month&apos;s spending went
                  </h3>
                </div>
                <ExpenseSplitCard overview={mockOverview} summary={mockSummary} loading={false} animateEntrance={false} />
              </motion.div>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.42, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-6 rounded-[28px] border border-slate-200/90 bg-white p-5 sm:p-7 shadow-sm flex flex-col justify-between gap-5"
              >
                <div>
                  <h3 className="text-[18px] font-semibold text-slate-900">
                    Targets and broader balance sheet
                  </h3>
                </div>

                {/* Goal sample card */}
                <div className="rounded-2xl border border-slate-200/90 bg-[#F8FAFD] p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-200/70 bg-indigo-50 text-indigo-600">
                        <TargetVaultIcon size={20} />
                      </div>
                      <div>
                        <p className="text-[14px] font-semibold text-slate-900">Emergency Reserve</p>
                        <p className="text-[12px] text-slate-500">Target: Dec 2026</p>
                      </div>
                    </div>
                    <span className="text-[13px] font-bold text-indigo-600">67.5%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 mb-2">
                    <div className="h-full w-[67.5%] rounded-full bg-indigo-600" />
                  </div>
                  <p className="text-[12.5px] text-slate-600">
                    ₹1,35,000 saved of ₹2,00,000 target
                  </p>
                </div>

                {/* Net worth sample card */}
                <div className="rounded-2xl border border-slate-200/90 bg-[#F8FAFD] p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-200/70 bg-emerald-50 text-emerald-600">
                        <NetWorthLayersIcon size={20} />
                      </div>
                      <div>
                        <p className="text-[14px] font-semibold text-slate-900">Recorded Net Worth</p>
                        <p className="text-[12px] text-slate-500">Assets minus liabilities</p>
                      </div>
                    </div>
                    <p className="text-[18px] font-bold text-slate-900">₹11,40,000</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-[12.5px]">
                    <div className="rounded-xl bg-white border border-slate-200/80 px-3 py-2">
                      <span className="text-slate-500 block">Assets</span>
                      <span className="font-semibold text-emerald-700">₹14,20,000</span>
                    </div>
                    <div className="rounded-xl bg-white border border-slate-200/80 px-3 py-2">
                      <span className="text-slate-500 block">Liabilities</span>
                      <span className="font-semibold text-rose-700">₹2,80,000</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          <p className="text-center text-[13px] text-slate-500 mt-6">
            Illustrative figures shown. Any forecast or pace projection is an estimate based on the information you enter.
          </p>
        </div>
      </section>

      {/* ── 5. Dark Section: Planning, Forecasts & Limits ── */}
      <section
        id="limits"
        className="relative overflow-hidden bg-[#0d1117] text-[#e6edf3] py-20 sm:py-24 px-4 sm:px-6 scroll-mt-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(52,211,153,0.08),transparent_70%)]"
        />
        <div className="relative z-10 mx-auto max-w-[1240px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6">
              <h2 className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold tracking-tight leading-tight text-white mb-4">
                Clear about what forecasts{' '}
                <span className="text-slate-400">can and cannot tell you.</span>
              </h2>
              <p className="text-[16px] leading-relaxed text-[#9aa4b2] mb-7">
                Finsight is built to organize your numbers and surface helpful context, not to replace your judgment or offer financial advice.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/methodology"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[14px] font-semibold text-slate-900 hover:bg-slate-100 transition-colors duration-200"
                >
                  Read how Finsight works <ArrowRightLineIcon size={15} />
                </Link>
                <Link
                  href="/support"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-[14px] font-semibold text-white hover:bg-white/12 hover:border-white/25 transition-colors duration-200"
                >
                  Visit support
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: 'Estimates, not guarantees',
                  body: 'Cash flow forecasts and goal completion dates are statistical estimates calculated from the history you enter.',
                },
                {
                  title: 'You control the inputs',
                  body: 'Because bank accounts do not link automatically, summaries are only as complete as the transactions and assets you record.',
                },
                {
                  title: 'Prompts need your context',
                  body: 'Duplicate or spending-change alerts highlight patterns worth checking, leaving the final decision to you.',
                },
                {
                  title: 'Personal finance focus',
                  body: 'Finsight does not provide regulated investment, tax, or financial advice, nor does it guarantee savings outcomes.',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl border border-white/10 bg-[#161b22]/90 p-5 backdrop-blur-md"
                >
                  <h3 className="text-[15.5px] font-semibold text-white mb-2">{card.title}</h3>
                  <p className="text-[13.5px] leading-relaxed text-[#8b949e]">{card.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. Final CTA (soft gradient into frosted curved footer cap) ── */}
      <section className="relative z-10 bg-gradient-to-b from-white via-[#F4F7FB] to-[#E4EBF5] pt-16 sm:pt-24 pb-24 sm:pb-28 px-4 sm:px-6">
        <div className="mx-auto max-w-[740px] text-center">
          <div className="mx-auto mb-6 w-max">
            <Logo size="lg" iconOnly variant="light" />
          </div>
          <h2 className="text-[clamp(1.9rem,4.4vw,3rem)] font-semibold tracking-tight leading-[1.08] text-slate-900 mb-4">
            Start with a clearer picture.
          </h2>
          <p className="text-[16.5px] text-slate-600 leading-relaxed max-w-[520px] mx-auto mb-8">
            Bring in the transactions, goals, and balances you want to keep an eye on. Finsight helps you organize them in one place.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/register"
              style={{ ['--cta-hover-bg' as string]: '#4f46e5' }}
              className="cta-sweep inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-slate-900 px-7 text-[15px] font-semibold text-white shadow-sm"
            >
              Create an account <ArrowRightLineIcon size={15} className="text-slate-300" />
            </Link>
            <Link
              href="/login"
              className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full border border-slate-300 bg-white px-7 text-[15px] font-semibold text-slate-900 hover:border-slate-400/80 hover:bg-slate-50/90 transition-colors duration-200"
            >
              Log in
            </Link>
          </div>
        </div>
      </section>

      {/* ── 7. Two-Tier Architectural Footer ── */}
      <LandingFooter />
    </div>
  );
}
