'use client';
import Link from 'next/link';
import Logo from '@/components/ui/Logo';
import { ArrowRightLineIcon } from '@/components/ui/PremiumIcons';

export default function Footer() {
  const year = new Date().getFullYear();
  const groups = [
    {
      title: 'Product',
      links: [
        { label: 'Dashboard', href: '/dashboard' },
        { label: 'Transactions', href: '/transactions' },
        { label: 'Savings goals', href: '/goals' },
        { label: 'Assets & net worth', href: '/assets' },
      ],
    },
    {
      title: 'Planning',
      links: [
        { label: 'Forecasts', href: '/predictions' },
        { label: 'How Finsight works', href: '/methodology' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'For organizations', href: '/enterprise' },
      ],
    },
    {
      title: 'Help',
      links: [
        { label: 'Help & support', href: '/support' },
        { label: 'Contact us', href: '/contact' },
        { label: 'Settings', href: '/settings' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy policy', href: '/privacy' },
        { label: 'Terms of service', href: '/terms' },
      ],
    },
  ];

  return (
    <footer
      style={{
        borderTop: '1px solid var(--glass-border)',
        marginTop: '56px',
        padding: '44px 24px 28px',
        background: 'var(--glass)',
      }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Upper Directory Tier */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: '28px',
            paddingBottom: '32px',
            borderBottom: '1px solid var(--glass-border)',
          }}
        >
          {groups.map((group) => (
            <div key={group.title}>
              <h3
                style={{
                  fontSize: '11px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.14em',
                  color: 'var(--text2)',
                  fontWeight: 700,
                  margin: '0 0 14px',
                }}
              >
                {group.title}
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {group.links.map(({ label, href }) => (
                  <Link
                    key={label}
                    href={href}
                    style={{
                      fontSize: '13.5px',
                      color: 'var(--text)',
                      textDecoration: 'none',
                      fontWeight: 500,
                    }}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Lower Brand & Support Tier */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '24px',
            padding: '28px 0',
            borderBottom: '1px solid var(--glass-border)',
            alignItems: 'start',
          }}
        >
          <div>
            <Link
              href="/dashboard"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}
              className="focus:outline-none"
            >
              <Logo size="xs" />
            </Link>
            <p
              style={{
                fontSize: '13px',
                color: 'var(--text2)',
                lineHeight: 1.6,
                maxWidth: '290px',
                marginTop: '12px',
              }}
            >
              A personal finance intelligence platform for organizing transactions, reviewing spending, and tracking goals and net worth.
            </p>
          </div>

          <div>
            <p style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text)', marginBottom: '8px' }}>
              Need assistance?
            </p>
            <p style={{ fontSize: '12.5px', color: 'var(--text2)', lineHeight: 1.5, marginBottom: '12px' }}>
              Check our support guide or reach out directly.
            </p>
            <Link
              href="/support"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '12.5px',
                fontWeight: 600,
                color: 'var(--text)',
                border: '1px solid var(--glass-border)',
                borderRadius: '999px',
                padding: '6px 14px',
                textDecoration: 'none',
              }}
            >
              Help &amp; Support <ArrowRightLineIcon size={12} />
            </Link>
          </div>
        </div>

        {/* Bottom Legal & Estimate Bar */}
        <div
          style={{
            paddingTop: '18px',
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '10px',
          }}
        >
          <span style={{ fontSize: '12px', color: 'var(--text2)' }}>
            © {year} Finsight. Forecasts are estimates based on the information you add, not financial advice.
          </span>
          <div style={{ display: 'flex', gap: '16px', fontSize: '12px' }}>
            <Link href="/privacy" style={{ color: 'var(--text2)', textDecoration: 'none' }}>
              Privacy Policy
            </Link>
            <Link href="/terms" style={{ color: 'var(--text2)', textDecoration: 'none' }}>
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
