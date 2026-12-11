'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import LandingNav from '@/components/layout/LandingNav';
import LandingFooter from '@/components/layout/LandingFooter';
import { ArrowRightLineIcon } from '@/components/ui/PremiumIcons';

interface BrickSpec {
  id: string;
  col: number;
  row: number;
  color: string;
  topColor: string;
  delay: number;
}

const PALETTE = [
  { color: '#0F172A', topColor: '#334155' }, // Slate 900
  { color: '#6366F1', topColor: '#818CF8' }, // Indigo 500
  { color: '#0EA5E9', topColor: '#38BDF8' }, // Sky 500
  { color: '#10B981', topColor: '#34D399' }, // Emerald 500
  { color: '#8B5CF6', topColor: '#A78BFA' }, // Violet 500
];

// 5-row x 4-col pixel matrices for "4", "0", "4"
const DIGIT_4: [number, number][] = [
  [0, 0], [3, 0],
  [0, 1], [3, 1],
  [0, 2], [1, 2], [2, 2], [3, 2],
  [3, 3],
  [3, 4],
];

const DIGIT_0: [number, number][] = [
  [1, 0], [2, 0],
  [0, 1], [3, 1],
  [0, 2], [3, 2],
  [0, 3], [3, 3],
  [1, 4], [2, 4],
];

function build404Bricks(): BrickSpec[] {
  const digits = [
    { cells: DIGIT_4, offsetX: 0 },
    { cells: DIGIT_0, offsetX: 5 },
    { cells: DIGIT_4, offsetX: 10 },
  ];

  const bricks: BrickSpec[] = [];
  digits.forEach((digit, dIdx) => {
    // Sort bottom-to-top so lower bricks land first
    const sorted = [...digit.cells].sort((a, b) => b[1] - a[1] || a[0] - b[0]);
    sorted.forEach(([cx, cy], idx) => {
      const swatch = PALETTE[(dIdx * 3 + idx) % PALETTE.length];
      bricks.push({
        id: `d${dIdx}-${cx}-${cy}`,
        col: digit.offsetX + cx,
        row: cy,
        color: swatch.color,
        topColor: swatch.topColor,
        delay: dIdx * 0.14 + idx * 0.045,
      });
    });
  });
  return bricks;
}

const BRICKS = build404Bricks();

export default function NotFound() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFD] text-slate-900 font-sans overflow-x-clip selection:bg-indigo-200 selection:text-indigo-950">
      <LandingNav />

      <main className="flex-1 w-full max-w-[960px] mx-auto pt-28 sm:pt-36 pb-24 px-4 sm:px-6 flex flex-col items-center justify-center text-center">
        {/* Lego 404 Stage */}
        <div
          className="relative w-full max-w-[540px] aspect-[14/6] mb-10 select-none"
          role="img"
          aria-label="404 built from falling Lego bricks"
        >
          {/* Subtle floor shadow */}
          <div className="absolute inset-x-8 -bottom-3 h-4 rounded-full bg-slate-900/10 blur-md pointer-events-none" />

          <div
            className="relative w-full h-full grid"
            style={{
              gridTemplateColumns: 'repeat(14, minmax(0, 1fr))',
              gridTemplateRows: 'repeat(5, minmax(0, 1fr))',
              gap: '4px',
            }}
          >
            {BRICKS.map((brick) => (
              <motion.div
                key={brick.id}
                style={{
                  gridColumnStart: brick.col + 1,
                  gridRowStart: brick.row + 1,
                  backgroundColor: brick.color,
                }}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: -220, scale: 0.85, rotate: (brick.col % 2 === 0 ? -1 : 1) * 8 }
                }
                animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : {
                        type: 'spring',
                        stiffness: 260,
                        damping: 18,
                        mass: 0.9,
                        delay: brick.delay,
                      }
                }
                whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.06 }}
                className="relative rounded-[4px] shadow-[0_3px_0_rgba(15,23,42,0.28),inset_0_1px_0_rgba(255,255,255,0.25)] border border-black/10"
              >
                {/* Lego stud on top */}
                <div
                  className="absolute left-1/2 -translate-x-1/2 -top-[4px] w-[52%] h-[5px] rounded-t-[3px] shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]"
                  style={{ backgroundColor: brick.topColor }}
                />
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : 0.45 }}
          className="max-w-[480px]"
        >
          <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-indigo-600 mb-3">
            Page not found
          </p>
          <h1 className="text-[clamp(1.9rem,4vw,2.75rem)] font-semibold tracking-[-0.03em] leading-[1.1] text-slate-900 mb-4">
            This page isn&apos;t in your ledger.
          </h1>
          <p className="text-[16px] text-slate-600 leading-relaxed mb-8">
            The link you followed may be outdated or moved. Head back to Finsight to continue reviewing your finances.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="cta-sweep inline-flex items-center gap-2.5 bg-slate-900 text-white px-7 py-3.5 rounded-full text-[15px] font-semibold shadow-sm"
            >
              <span>Back to home</span>
              <ArrowRightLineIcon size={16} />
            </Link>
            <Link
              href="/support"
              className="inline-flex items-center gap-2 bg-white text-slate-800 border border-slate-200 px-6 py-3.5 rounded-full text-[15px] font-medium hover:bg-slate-50 transition-colors"
            >
              Visit support
            </Link>
          </div>
        </motion.div>
      </main>

      <LandingFooter />
    </div>
  );
}
