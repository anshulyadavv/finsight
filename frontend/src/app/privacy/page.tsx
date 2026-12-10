'use client';
import LandingNav from '@/components/layout/LandingNav';
import LandingFooter from '@/components/layout/LandingFooter';
import BackHomeLink from '@/components/layout/BackHomeLink';

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="mb-10 last:mb-0">
    <h2 className="text-[18px] font-semibold text-slate-900 mb-4 pb-3 border-b border-slate-100 tracking-tight">
      {title}
    </h2>
    <div className="text-[15px] text-slate-600 leading-relaxed">{children}</div>
  </div>
);

const P = ({ children }: { children: React.ReactNode }) => (
  <p className="mb-4">{children}</p>
);

const Ul = ({ items }: { items: string[] }) => (
  <ul className="list-disc pl-5 mb-4 space-y-2">
    {items.map((item, i) => (
      <li key={i}>{item}</li>
    ))}
  </ul>
);

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFD] text-slate-900 font-sans overflow-x-clip selection:bg-indigo-200 selection:text-indigo-950">
      <LandingNav />

      <main className="flex-1 w-full max-w-[820px] mx-auto pt-28 sm:pt-32 pb-20 px-4 sm:px-6">
        <div className="mb-8"><BackHomeLink /></div>
        <div className="mb-10">
          <h1 className="text-[clamp(2.25rem,4.5vw,3.4rem)] font-semibold tracking-[-0.03em] leading-[1.06] text-slate-900 mb-3">
            Privacy Policy
          </h1>
          <p className="text-[14.5px] text-slate-500">
            Last updated: March 23, 2026 · Effective immediately
          </p>
        </div>

        <div className="bg-white rounded-[24px] p-7 md:p-11 border border-slate-200/90 shadow-sm">
            <Section title="1. Introduction">
              <P>FinSight ({'"'}we{'"'}, {'"'}our{'"'}, or {'"'}us{'"'}) is committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our personal finance intelligence platform.</P>
              <P>Please read this policy carefully. If you disagree with its terms, please discontinue use of the platform.</P>
            </Section>

            <Section title="2. Information We Collect">
              <P><strong className="text-gray-900">Account Information</strong></P>
              <Ul items={[
                'Name and email address provided during registration',
                'Encrypted password (we never store plaintext passwords)',
                'Currency preference and notification settings',
              ]}/>
              <P><strong className="text-gray-900">Financial Data</strong></P>
              <Ul items={[
                'Transaction records you manually enter or import via CSV',
                'Merchant names, amounts, dates, and categories you assign',
                'Budget limits and spending goals you configure',
                'Bank card metadata (last 4 digits, expiry — never full card numbers)',
              ]}/>
              <P><strong className="text-gray-900">Usage Data</strong></P>
              <Ul items={[
                'Log data including IP address, browser type, pages visited',
                'Device information and operating system',
                'Feature usage patterns to improve the product',
              ]}/>
            </Section>

            <Section title="3. How We Use Your Information">
              <P>We use the information we collect to:</P>
              <Ul items={[
                'Provide, operate, and maintain the FinSight platform',
                'Generate AI-powered insights, anomaly alerts, and spending predictions',
                'Auto-categorize transactions using our ML models',
                'Send transactional emails (account verification, security alerts)',
                'Send optional weekly digest and insight notifications (opt-out available)',
                'Improve our categorization models through aggregate, anonymized data',
                'Comply with legal obligations',
              ]}/>
              <P>We do <strong className="text-gray-900 font-black">not</strong> sell your personal data to third parties. We do not use your financial data for advertising purposes.</P>
            </Section>

            <Section title="4. Data Storage and Security">
              <P>Your data is stored in encrypted PostgreSQL databases. We implement the following security measures:</P>
              <Ul items={[
                'Passwords hashed using bcrypt with salt rounds ≥ 12',
                'JWT tokens with short expiry (15 minutes access, 7 days refresh)',
                'All data transmitted over HTTPS/TLS 1.2+',
                'Database credentials rotated regularly',
                'Redis cache with authentication for session data',
                'Regular security audits and dependency updates',
              ]}/>
              <P>While we implement industry-standard security practices, no method of transmission over the internet is 100% secure. We cannot guarantee absolute security.</P>
            </Section>

            <Section title="5. Data Retention">
              <P>We retain your data for as long as your account is active. Upon account deletion:</P>
              <Ul items={[
                'Your personal data is deleted within 30 days',
                'Transaction data is permanently removed from our servers',
                'Anonymized aggregate statistics may be retained for product improvement',
                'Backups are purged within 90 days of deletion',
              ]}/>
            </Section>

            <Section title="6. Third-Party Services">
              <P>FinSight integrates with the following third-party services:</P>
              <Ul items={[
                'Email delivery via SMTP (transactional emails only)',
                'Machine learning inference via our internal Python microservice',
                'No third-party analytics SDKs embedded in the frontend',
              ]}/>
            </Section>

            <Section title="7. Your Rights">
              <P>Depending on your jurisdiction, you may have the right to:</P>
              <Ul items={[
                'Access the personal data we hold about you',
                'Correct inaccurate data',
                'Request deletion of your data ("right to be forgotten")',
                'Export your data in a portable format (CSV export available in-app)',
                'Opt out of non-essential communications',
                'Lodge a complaint with your local data protection authority',
              ]}/>
              <P>To exercise these rights, contact us at <strong className="text-violet-600">privacy@finsight.app</strong></P>
            </Section>

            <Section title="8. Cookies">
              <P>FinSight uses minimal cookies:</P>
              <Ul items={[
                'Authentication cookies (accessToken, refreshToken) — essential for login sessions',
                'Theme preference (localStorage) — stores light/dark mode preference',
                'No third-party tracking or advertising cookies',
              ]}/>
            </Section>

            <Section title="9. Children's Privacy">
              <P>FinSight is not directed to individuals under the age of 18. We do not knowingly collect personal information from minors. If you become aware that a child has provided us with personal information, please contact us immediately.</P>
            </Section>

            <Section title="10. Changes to This Policy">
              <P>We may update this Privacy Policy periodically. We will notify you of material changes by email or via an in-app notification at least 14 days before the changes take effect. Continued use of the platform after changes constitutes acceptance.</P>
            </Section>

            <div className="p-6 bg-violet-50 rounded-[16px] border border-violet-100">
              <p className="text-[14px] text-gray-700 font-medium">
                Questions about this policy? Contact us at <strong className="text-violet-600 font-black">privacy@finsight.app</strong>
              </p>
            </div>
        </div>
      </main>
      <LandingFooter />
    </div>
  );
}
