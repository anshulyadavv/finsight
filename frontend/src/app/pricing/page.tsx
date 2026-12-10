'use client';
import Link from 'next/link';
import LandingNav from '@/components/layout/LandingNav';
import LandingFooter from '@/components/layout/LandingFooter';
import BackHomeLink from '@/components/layout/BackHomeLink';

export default function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFD] text-slate-900 font-sans overflow-x-clip selection:bg-indigo-200 selection:text-indigo-950">
      <LandingNav />
      <main className="flex-1 w-full max-w-[900px] mx-auto pt-28 sm:pt-32 pb-20 px-4 sm:px-6">
        <div className="mb-8"><BackHomeLink /></div>
        <h1 className="text-[clamp(2.25rem,4.5vw,3.4rem)] font-semibold tracking-[-0.03em] leading-[1.06] text-slate-900 mb-5">
          Clear about what’s available.
        </h1>
        <p className="text-[17px] text-slate-600 leading-relaxed max-w-[660px] mb-10">
          Finsight is in beta. We are still shaping the product and its plans, so paid plan prices and limits have not been published yet.
        </p>
        <div className="bg-white rounded-[24px] p-7 sm:p-10 border border-slate-200/90 shadow-sm">
          <h2 className="text-[22px] font-semibold tracking-tight text-slate-900 mb-3">
            Explore Finsight during beta
          </h2>
          <p className="text-[15.5px] text-slate-600 leading-relaxed mb-7">
            Create an account to try the current personal finance tools: transaction tracking, spending summaries, goals, asset and liability tracking, and forecasts based on the information you add.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/register" style={{ ['--cta-hover-bg' as string]: '#4f46e5' }} className="cta-sweep inline-flex min-h-11 items-center justify-center bg-slate-900 text-white px-7 py-2.5 rounded-full text-[14px] font-semibold">
              Create an account
            </Link>
            <Link href="/support" className="inline-flex min-h-11 items-center justify-center bg-slate-50 hover:bg-slate-100/80 hover:border-slate-300 text-slate-800 px-7 py-2.5 rounded-full text-[14px] font-semibold border border-slate-200 transition-colors duration-200">
              Ask a pricing question
            </Link>
          </div>
        </div>
        <p className="text-[14px] text-slate-500 leading-relaxed mt-7">
          Plan details will be added to this page when they are available.
        </p>
      </main>
      <LandingFooter />
    </div>
  );
}
