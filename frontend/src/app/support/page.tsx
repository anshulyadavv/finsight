'use client';
import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import {
  MailEnvelopeIcon,
  BookMethodologyIcon,
  SupportBeaconIcon,
  SparkPulseIcon,
  ArrowRightLineIcon,
} from '@/components/ui/PremiumIcons';
import LandingNav from '@/components/layout/LandingNav';
import LandingFooter from '@/components/layout/LandingFooter';
import BackHomeLink from '@/components/layout/BackHomeLink';

const FAQS = [
  {
    q: 'Do I need to connect my bank?',
    a: 'No. Finsight does not currently connect to bank accounts automatically. You can enter transactions yourself or import a CSV file exported from your bank.',
  },
  {
    q: 'How accurate are the spending predictions?',
    a: 'A forecast is an estimate based on the financial history in your account. More consistent history gives it more context, but no forecast can account for every change in your life. Use it as one input when planning, not as a guarantee.',
  },
  {
    q: 'How do I add transactions?',
    a: 'Add them in the Transactions area or import a CSV export from your bank. You can search and filter your activity, and edit details such as the category when needed.',
  },
  {
    q: 'Is my financial data safe?',
    a: 'Read our Privacy Policy for details about how Finsight handles account information and data. Avoid adding information you do not want stored in your account.',
  },
  {
    q: 'How do insights get generated?',
    a: 'Finsight reviews the activity recorded in your account for patterns such as category changes, recurring charges, and possible duplicates. Treat an insight as a prompt to take a closer look; it may not have the full context behind a transaction.',
  },
  {
    q: 'Can I export my data?',
    a: 'Transaction export is available from the Dashboard. Choose the month you want to review before exporting.',
  },
  {
    q: 'How do I delete my account?',
    a: 'Contact support@finsight.app to request account deletion. We can help you with the next steps.',
  },
  {
    q: 'What is the Anomaly Alert card?',
    a: 'An alert points out a transaction that may be unusual compared with the activity recorded in your account, or may look like a duplicate. Check the transaction details before deciding whether anything needs to be done.',
  },
];

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-6 text-left group transition-all"
      >
        <span className="text-[16px] font-bold text-gray-900 group-hover:text-violet-600 transition-colors tracking-tight leading-snug pr-8">
          {q}
        </span>
        <div className={`flex-shrink-0 w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center transition-transform duration-300 ${open ? 'rotate-180 bg-violet-50 text-violet-600' : 'text-gray-400'}`}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }} 
            animate={{ opacity: 1, height: 'auto' }} 
            exit={{ opacity: 0, height: 0 }} 
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-[15px] text-gray-500 font-medium leading-relaxed pb-6 tracking-tight">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function SupportPage() {
  const shouldReduceMotion = useReducedMotion();
  const CARDS = [
    { icon: MailEnvelopeIcon,    title: 'Email Support',      desc: 'Send us a note about a question or account issue.',       action: 'support@finsight.app', href: 'mailto:support@finsight.app', color: 'bg-violet-50 text-violet-600' },
    { icon: BookMethodologyIcon, title: 'How Finsight works', desc: 'Learn how to add your information and read forecasts.',   action: 'Read the methodology', href: '/methodology',              color: 'bg-blue-50 text-blue-600' },
    { icon: SupportBeaconIcon,   title: 'Bug Reports',        desc: 'Found a bug? Report it and help us improve',              action: 'bugs@finsight.app',    href: 'mailto:bugs@finsight.app',    color: 'bg-emerald-50 text-emerald-600' },
    { icon: SparkPulseIcon,      title: 'Feature Requests',   desc: 'Suggest new features or improvements',                    action: 'feedback@finsight.app',href: 'mailto:feedback@finsight.app',color: 'bg-amber-50 text-amber-600' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFD] text-slate-900 font-sans overflow-x-clip selection:bg-indigo-200 selection:text-indigo-950">
      <LandingNav />

      <main className="flex-1 w-full max-w-[900px] mx-auto pt-28 sm:pt-32 pb-20 px-4 sm:px-6">
        <div className="mb-8"><BackHomeLink /></div>
        <div className="mb-12">
          <h1 className="text-[clamp(2.25rem,4.5vw,3.4rem)] font-semibold tracking-[-0.03em] leading-[1.06] text-slate-900 mb-4">
            How can we help?
          </h1>
          <p className="text-[17px] text-slate-600 max-w-[540px] leading-relaxed">
            Practical answers about adding your information, reading forecasts, and getting help.
          </p>
        </div>

          {/* Contact cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-20">
            {CARDS.map(({ icon: Icon, title, desc, action, href, color }) => (
              <motion.div
                key={title}
                whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.01 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className="h-full"
              >
              <Link 
                href={href}
                className="group p-8 bg-white rounded-[28px] border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden flex flex-col justify-between min-h-[220px]"
              >
                <div>
                  <div className={`w-12 h-12 rounded-[14px] flex items-center justify-center mb-6 shadow-sm ${color}`}>
                    <Icon size={20} />
                  </div>
                  <h3 className="text-[20px] font-black text-gray-900 tracking-tight mb-2">{title}</h3>
                  <p className="text-[14px] text-gray-500 font-medium leading-relaxed tracking-tight mb-6">{desc}</p>
                </div>
                <div className="flex items-center gap-2 text-[14px] font-bold text-gray-900 group-hover:gap-3 transition-all">
                  {action} <ArrowRightLineIcon size={14} className="text-gray-400 group-hover:text-gray-900 transition-colors" />
                </div>
                {/* Subtle Decorative Orb */}
                <div className={`absolute -right-10 -bottom-10 w-32 h-32 rounded-full opacity-10 blur-2xl group-hover:scale-150 transition-transform duration-700 ${color.split(' ')[0]}`} />
              </Link>
              </motion.div>
            ))}
          </div>

          {/* FAQ Section */}
          <div className="bg-white rounded-[32px] p-8 md:p-12 border border-gray-100 shadow-sm mb-16 relative overflow-hidden">
            <div className="mb-10">
              <h2 className="text-[28px] font-black text-gray-900 tracking-tight mb-2">Frequently Asked Questions</h2>
              <p className="text-[15px] text-gray-500 font-medium tracking-tight">How to use the information Finsight shows you.</p>
            </div>
            <div className="space-y-2">
              {FAQS.map((faq, i) => (
                <FAQItem key={i} {...faq} index={i} />
              ))}
            </div>
          </div>

          <div className="text-center p-10 bg-slate-900 rounded-[28px] shadow-lg">
            <h2 className="text-[24px] md:text-[32px] font-semibold text-white tracking-tight mb-2">Tell us what you need help with</h2>
            <p className="text-[15.5px] text-slate-300 mb-8">Email us and include any details that will help us understand the issue.</p>
            <a 
              href="mailto:support@finsight.app"
              className="inline-flex items-center gap-2.5 bg-white text-slate-900 px-8 py-3.5 rounded-full text-[15px] font-semibold hover:bg-slate-100 transition-colors duration-200"
            >
              <MailEnvelopeIcon size={17} />
              Contact Support
            </a>
          </div>
      </main>
      <LandingFooter />
    </div>
  );
}
