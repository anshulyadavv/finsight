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

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFD] text-slate-900 font-sans overflow-x-clip selection:bg-indigo-200 selection:text-indigo-950">
      <LandingNav />

      <main className="flex-1 w-full max-w-[820px] mx-auto pt-28 sm:pt-32 pb-20 px-4 sm:px-6">
        <div className="mb-8"><BackHomeLink /></div>
        <div className="mb-10">
          <h1 className="text-[clamp(2.25rem,4.5vw,3.4rem)] font-semibold tracking-[-0.03em] leading-[1.06] text-slate-900 mb-3">
            Terms of Service
          </h1>
          <p className="text-[14.5px] text-slate-500">
            Last updated: March 23, 2026 · By using FinSight, you agree to these terms.
          </p>
        </div>

        <div className="bg-white rounded-[24px] p-7 md:p-11 border border-slate-200/90 shadow-sm">
            <Section title="1. Acceptance of Terms">
              <P>By accessing or using FinSight ({'"'}the Service{'"'}), you agree to be bound by these Terms of Service. If you do not agree to all the terms and conditions, you must not access or use the Service.</P>
              <P>These terms apply to all visitors, users, and others who access or use the Service.</P>
            </Section>

            <Section title="2. Description of Service">
              <P>FinSight is a personal finance intelligence platform that provides:</P>
              <Ul items={[
                'Transaction tracking and categorization using AI/ML models',
                'Spending analytics, insights, and anomaly detection',
                'Monthly spending predictions and budget management tools',
                'Data visualization through charts and dashboards',
                'CSV export of your financial data',
              ]}/>
              <P>FinSight is a personal finance tool only. It does not provide financial advice, investment recommendations, tax advice, or any regulated financial services.</P>
            </Section>

            <Section title="3. User Accounts">
              <P>To use FinSight, you must create an account. You agree to:</P>
              <Ul items={[
                'Provide accurate, current, and complete information during registration',
                'Maintain the security of your password and promptly notify us of any unauthorized access',
                'Be responsible for all activity that occurs under your account',
                'Not share your account credentials with any third party',
                'Not create more than one account per person',
              ]}/>
              <P>We reserve the right to terminate accounts that violate these terms or that have been inactive for more than 24 months.</P>
            </Section>

            <Section title="4. Acceptable Use">
              <P>You agree not to:</P>
              <Ul items={[
                'Use the Service for any unlawful purpose or in violation of any regulations',
                'Attempt to gain unauthorized access to any portion of the Service',
                'Interfere with or disrupt the integrity or performance of the Service',
                'Reverse engineer, decompile, or disassemble any part of the Service',
                'Upload malicious code, viruses, or any software intended to damage the platform',
                'Impersonate any person or entity or misrepresent your affiliation',
                'Collect or harvest user data without authorization',
                'Use the Service to process data for persons other than yourself',
              ]}/>
            </Section>

            <Section title="5. Financial Data Disclaimer">
              <P><strong className="text-gray-900 font-bold">Important:</strong> FinSight is not a financial advisor, bank, or regulated financial institution.</P>
              <Ul items={[
                'AI insights and predictions are for informational purposes only',
                'Spending predictions may not be accurate and should not be relied upon for financial decisions',
                'Anomaly detection may produce false positives or miss actual anomalies',
                'We are not responsible for financial decisions made based on data shown in the platform',
                'Always consult a qualified financial advisor for investment or tax decisions',
              ]}/>
            </Section>

            <Section title="6. Intellectual Property">
              <P>The Service and its original content, features, and functionality are owned by FinSight and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.</P>
              <P>You retain ownership of all financial data you enter into the platform. By using the Service, you grant us a limited license to process and analyze your data solely to provide the Service to you.</P>
            </Section>

            <Section title="7. Data Accuracy">
              <P>You are responsible for the accuracy of data you enter into the platform. FinSight:</P>
              <Ul items={[
                'Does not verify the accuracy of transaction data you provide',
                'Cannot guarantee that AI categorization is 100% accurate',
                'Is not responsible for errors arising from inaccurate data entry',
                'Provides tools to correct categorizations and data (edit/delete transactions)',
              ]}/>
            </Section>

            <Section title="8. Limitation of Liability">
              <P>To the maximum extent permitted by applicable law, FinSight shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, goodwill, or other intangible losses, resulting from:</P>
              <Ul items={[
                'Your use of or inability to use the Service',
                'Any unauthorized access to or use of our servers and your data stored therein',
                'Any interruption or cessation of transmission to or from the Service',
                'Any financial decisions made based on insights or predictions shown in the platform',
              ]}/>
            </Section>

            <Section title="9. Service Availability">
              <P>We strive for high availability but do not guarantee uninterrupted access. We may:</P>
              <Ul items={[
                'Perform scheduled maintenance with reasonable advance notice',
                'Temporarily suspend access during emergency maintenance',
                'Modify or discontinue features with reasonable notice',
                'Terminate the Service with 30 days notice to registered users',
              ]}/>
            </Section>

            <Section title="10. Governing Law">
              <P>These Terms shall be governed and construed in accordance with the laws of India, without regard to its conflict of law provisions. Any disputes arising under these terms shall be subject to the exclusive jurisdiction of the courts located in Delhi, India.</P>
            </Section>

            <Section title="11. Changes to Terms">
              <P>We reserve the right to modify these terms at any time. We will provide at least 14 days notice of material changes via email or in-app notification. Continued use of the Service after changes constitutes acceptance of the new terms.</P>
            </Section>

            <div className="p-6 bg-emerald-50 rounded-[16px] border border-emerald-100">
              <p className="text-[14px] text-gray-700 font-medium">
                Questions about these terms? Contact us at <strong className="text-emerald-600 font-black">legal@finsight.app</strong>
              </p>
            </div>
        </div>
      </main>
      <LandingFooter />
    </div>
  );
}
