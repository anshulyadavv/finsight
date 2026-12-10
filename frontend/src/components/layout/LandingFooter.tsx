'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Logo from '@/components/ui/Logo';
import { ArrowRightLineIcon } from '@/components/ui/PremiumIcons';

export default function LandingFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'start center'],
  });
  const capY = useTransform(scrollYProgress, [0, 1], [18, 0]);

  return (
    <footer ref={footerRef} className="relative z-20 -mt-10 sm:-mt-14">
      <motion.div
        style={{ y: shouldReduceMotion ? 0 : capY }}
        className="rounded-t-[32px] sm:rounded-t-[48px] border-t border-white/90 bg-gradient-to-b from-white/75 via-[#F4F7FB]/95 to-white backdrop-blur-2xl shadow-[0_-22px_54px_-24px_rgba(15,23,42,0.12)] pt-14 sm:pt-16 pb-10 px-4 sm:px-6"
      >
        <div className="mx-auto max-w-[1240px]">
          {/* Upper Directory Tier */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 pb-12 border-b border-slate-200/80">
            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-slate-500 mb-4">
                Platform
              </p>
              <ul className="space-y-3 text-[14px]">
                {[
                  { label: 'Capabilities', href: '/#capabilities' },
                  { label: 'Dashboard preview', href: '/#preview' },
                  { label: 'How it works', href: '/#how-it-works' },
                  { label: 'Forecast limits', href: '/#limits' },
                ].map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="font-medium text-slate-700 hover:text-indigo-600 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-slate-500 mb-4">
                Planning &amp; Learn
              </p>
              <ul className="space-y-3 text-[14px]">
                {[
                  { label: 'Methodology', href: '/methodology' },
                  { label: 'Pricing & beta', href: '/pricing' },
                  { label: 'For organizations', href: '/enterprise' },
                ].map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="font-medium text-slate-700 hover:text-indigo-600 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-slate-500 mb-4">
                Account
              </p>
              <ul className="space-y-3 text-[14px]">
                {[
                  { label: 'Create an account', href: '/register' },
                  { label: 'Log in', href: '/login' },
                  { label: 'Dashboard', href: '/dashboard' },
                ].map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="font-medium text-slate-700 hover:text-indigo-600 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-slate-500 mb-4">
                Help &amp; Legal
              </p>
              <ul className="space-y-3 text-[14px]">
                {[
                  { label: 'Help and support', href: '/support' },
                  { label: 'Contact us', href: '/contact' },
                  { label: 'Privacy policy', href: '/privacy' },
                  { label: 'Terms of service', href: '/terms' },
                ].map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="font-medium text-slate-700 hover:text-indigo-600 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Lower Architectural Info & Support Tier */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 py-10 border-b border-slate-200/80 items-start">
            <div className="md:col-span-5">
              <Logo variant="light" size="sm" />
              <p className="text-[14px] text-slate-600 leading-relaxed mt-4 max-w-[360px]">
                A personal finance intelligence platform for organizing transactions, reviewing spending patterns, and tracking goals and net worth.
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-slate-900 mb-2">
                Support
              </p>
              <p className="text-[13.5px] text-slate-600 leading-relaxed mb-4 max-w-[280px]">
                Have questions about CSV imports, forecasts, or your account? Visit support or send us a note.
              </p>
              <Link
                href="/support"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-[13px] font-semibold text-slate-900 hover:border-slate-400/80 hover:bg-slate-50/90 transition-colors duration-200"
              >
                Help &amp; Support <ArrowRightLineIcon size={13} />
              </Link>
            </div>

            <div className="md:col-span-3">
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-slate-900 mb-2">
                Contact
              </p>
              <a
                href="mailto:support@finsight.app"
                className="block text-[14px] font-medium text-slate-700 hover:text-indigo-600 transition-colors mb-1"
              >
                support@finsight.app
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center text-[13px] text-slate-500 hover:text-slate-900 transition-colors"
              >
                Contact page
              </Link>
            </div>
          </div>

          {/* Bottom Legal & Estimate Disclosure */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pt-7 text-[12.5px] text-slate-500">
            <p>
              © {new Date().getFullYear()} Finsight. Forecasts are estimates based on the information you enter, not financial advice.
            </p>
            <div className="flex items-center gap-5">
              <Link href="/privacy" className="hover:text-slate-900 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-slate-900 transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
