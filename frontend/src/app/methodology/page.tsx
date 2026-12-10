'use client';
import Link from 'next/link';
import LandingNav from '@/components/layout/LandingNav';
import LandingFooter from '@/components/layout/LandingFooter';
import BackHomeLink from '@/components/layout/BackHomeLink';

const sections = [
  {
    title: 'Start with the information you add',
    body: 'Finsight does not currently connect to bank accounts automatically. You can enter transactions yourself or import a CSV exported from your bank. The summaries and forecasts are only as complete as the information in your account.',
  },
  {
    title: 'Organize and review transactions',
    body: 'Transactions are grouped by details such as date, merchant, type, and category. You can search, filter, and edit entries, so you can correct a category or description when the first pass does not look right.',
  },
  {
    title: 'Read forecasts as estimates',
    body: 'Finsight uses your recorded financial history to estimate upcoming income, expenses, and savings. A short or irregular history gives the forecast less to work with. A projection is a planning aid, not a promise or financial advice.',
  },
  {
    title: 'Use insights as prompts',
    body: 'Spending changes, recurring charges, and possible duplicate transactions can be surfaced for you to review. These prompts can be useful starting points, but they may need your context before you decide what to do.',
  },
  {
    title: 'Keep goals and net worth in context',
    body: 'Savings goals track a target, a deadline, and contributions you record. Assets and liabilities help build a broader net worth view. Keep those details up to date if you want the picture to reflect your current situation.',
  },
];

export default function MethodologyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFD] text-slate-900 font-sans overflow-x-clip selection:bg-indigo-200 selection:text-indigo-950">
      <LandingNav />
      <main className="flex-1 w-full max-w-[850px] mx-auto pt-28 sm:pt-32 pb-20 px-4 sm:px-6">
        <div className="mb-8"><BackHomeLink /></div>
        <h1 className="text-[clamp(2.25rem,4.5vw,3.4rem)] font-semibold tracking-[-0.03em] leading-[1.06] text-slate-900 mb-5">
          A useful picture starts with honest inputs.
        </h1>
        <p className="text-[17px] text-slate-600 leading-relaxed mb-12">
          Here is what Finsight does with the information you add, and how to read what it shows you.
        </p>
        <div className="space-y-4">
          {sections.map((section, index) => (
            <section key={section.title} className="bg-white rounded-[24px] p-7 md:p-9 border border-slate-200/90 shadow-sm">
              <p className="text-[12px] font-bold text-indigo-600 mb-2.5">{String(index + 1).padStart(2, '0')}</p>
              <h2 className="text-[20px] font-semibold tracking-tight text-slate-900 mb-2.5">{section.title}</h2>
              <p className="text-[15.5px] text-slate-600 leading-relaxed">{section.body}</p>
            </section>
          ))}
        </div>
        <p className="text-[14px] text-slate-500 leading-relaxed mt-8">
          Want the practical version?{' '}
          <Link href="/support" className="text-indigo-600 font-medium underline underline-offset-4">Visit support</Link>{' '}
          or{' '}
          <Link href="/register" className="text-indigo-600 font-medium underline underline-offset-4">create an account</Link>{' '}
          to explore Finsight.
        </p>
      </main>
      <LandingFooter />
    </div>
  );
}
