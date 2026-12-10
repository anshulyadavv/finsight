'use client';
import LandingNav from '@/components/layout/LandingNav';
import LandingFooter from '@/components/layout/LandingFooter';
import BackHomeLink from '@/components/layout/BackHomeLink';

export default function EnterprisePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFD] text-slate-900 font-sans overflow-x-clip selection:bg-indigo-200 selection:text-indigo-950">
      <LandingNav />
      <main className="flex-1 w-full max-w-[800px] mx-auto pt-28 sm:pt-32 pb-20 px-4 sm:px-6">
        <div className="mb-8"><BackHomeLink /></div>
        <h1 className="text-[clamp(2.25rem,4.5vw,3.4rem)] font-semibold tracking-[-0.03em] leading-[1.06] text-slate-900 mb-6">
          Finsight is focused on personal finances.
        </h1>
        <div className="bg-white rounded-[24px] p-7 sm:p-10 border border-slate-200/90 shadow-sm">
          <p className="text-[16.5px] text-slate-600 leading-relaxed mb-6">
            We do not currently offer an enterprise plan. If you are exploring a team or partnership use, tell us a little about what you have in mind and we’ll let you know if it fits where the product is today.
          </p>
          <a
            href="mailto:support@finsight.app?subject=Finsight%20for%20organizations"
            style={{ ['--cta-hover-bg' as string]: '#4f46e5' }}
            className="cta-sweep inline-flex min-h-11 items-center bg-slate-900 text-white px-7 py-2.5 rounded-full text-[14px] font-semibold"
          >
            Contact Finsight
          </a>
        </div>
      </main>
      <LandingFooter />
    </div>
  );
}
