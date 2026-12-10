'use client';
import LandingNav from '@/components/layout/LandingNav';
import LandingFooter from '@/components/layout/LandingFooter';
import BackHomeLink from '@/components/layout/BackHomeLink';

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFD] text-slate-900 font-sans overflow-x-clip selection:bg-indigo-200 selection:text-indigo-950">
      <LandingNav />
      <main className="flex-1 w-full max-w-[800px] mx-auto pt-28 sm:pt-32 pb-20 px-4 sm:px-6">
        <div className="mb-8"><BackHomeLink /></div>
        <h1 className="text-[clamp(2.25rem,4.5vw,3.4rem)] font-semibold tracking-[-0.03em] leading-[1.06] text-slate-900 mb-6">
          We’re here to help.
        </h1>
        <div className="bg-white rounded-[24px] p-7 sm:p-10 border border-slate-200/90 shadow-sm">
          <p className="text-[16.5px] text-slate-600 leading-relaxed mb-6">
            For help with your account, a question about Finsight, or feedback on the product, send us an email. A short description of what you need will help us point you in the right direction.
          </p>
          <a
            href="mailto:support@finsight.app"
            style={{ ['--cta-hover-bg' as string]: '#4f46e5' }}
            className="cta-sweep inline-flex min-h-11 items-center bg-slate-900 text-white px-7 py-2.5 rounded-full text-[14px] font-semibold"
          >
            Email support@finsight.app
          </a>
        </div>
      </main>
      <LandingFooter />
    </div>
  );
}
