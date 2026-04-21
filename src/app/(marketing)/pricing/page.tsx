import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Pricing — Free forever',
  description: 'SendAny is completely free. No paid plans, no limits beyond 100MB.',
}

export default function PricingPage() {
  return (
    <div style={{ minHeight: '100dvh', paddingTop: '80px' }}>
      <div className="container" style={{ paddingTop: '64px', paddingBottom: '80px' }}>
        <div style={{ padding: '48px 0 40px', borderBottom: '1px solid var(--border)', marginBottom: '48px', textAlign: 'center' }}>
          <p className="page-tag">Pricing</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 6vw, 4rem)', fontWeight: 400, lineHeight: 1.1, color: 'var(--text)', marginBottom: '16px' }}>
            Free.<br /><em>Always.</em>
          </h1>
          <p style={{ fontSize: '16px', color: 'var(--text-3)' }}>
            No plans. No tiers. No credit card. No catch.
          </p>
        </div>

        {/* Single plan */}
        <div style={{ maxWidth: '400px', margin: '0 auto' }}>
          <div className="card" style={{ border: '1px solid var(--accent)', background: 'var(--accent-dim-2)', textAlign: 'center', padding: '40px 32px' }}>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px' }}>
              The only plan
            </p>
            <div style={{ fontSize: '3.5rem', fontFamily: 'var(--font-display)', color: 'var(--text)', marginBottom: '8px' }}>$0</div>
            <p style={{ fontSize: '13px', color: 'var(--text-3)', marginBottom: '32px' }}>per month, forever</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', textAlign: 'left', marginBottom: '32px' }}>
              {[
                '100MB max file size',
                'Any file type',
                'Instant share link',
                'Auto-expires in 24h',
                '10 downloads per file',
                'No account required',
                'No ads',
                'No tracking',
              ].map((f) => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '14px', color: 'var(--text-2)' }}>
                  <span style={{ color: 'var(--green)', fontWeight: 700 }}>✓</span>
                  {f}
                </div>
              ))}
            </div>

            <Link href="/" className="btn btn-accent" style={{ width: '100%' }}>
              Start sharing →
            </Link>
          </div>

          <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '13px', color: 'var(--text-3)', lineHeight: 1.6 }}>
            This is sustainable because it's cheap to run.<br />
            R2 storage + Vercel KV costs are minimal at this scale.
          </p>
        </div>
      </div>
    </div>
  )
}
