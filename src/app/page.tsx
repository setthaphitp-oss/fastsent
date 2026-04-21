import type { Metadata } from 'next'
import UploadWidget from '@/components/UploadWidget'

export const metadata: Metadata = {
  title: 'SendAny — Share files instantly, no account needed',
}

export default function Home() {
  return (
    <div style={{ minHeight: '100dvh', paddingTop: '80px' }}>
      {/* Hero */}
      <section style={{ padding: '80px 24px 64px', textAlign: 'center', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: '640px', margin: '0 auto' }}>
          <div className="badge badge-green" style={{ marginBottom: '24px' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--green)', display: 'inline-block' }} />
            No account required
          </div>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.5rem, 7vw, 4.5rem)',
            fontWeight: 400,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            marginBottom: '20px',
          }}>
            Share any file,<br />
            <em>instantly.</em>
          </h1>
          <p style={{
            color: 'var(--text-3)',
            fontSize: '16px',
            lineHeight: 1.7,
            marginBottom: '48px',
            maxWidth: '440px',
            margin: '0 auto 48px',
          }}>
            Up to 100MB. Auto-deletes after 24 hours or 10 downloads.
            No signup. No tracking. Just a link.
          </p>

          <UploadWidget />
        </div>
      </section>

      {/* Stats bar */}
      <section style={{ padding: '40px 24px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: '680px', margin: '0 auto' }} className="stat-grid">
          <div className="stat-item">
            <span className="stat-value">100<span style={{ fontSize: '1rem', color: 'var(--text-3)' }}>MB</span></span>
            <span className="stat-label">Max file size</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">24<span style={{ fontSize: '1rem', color: 'var(--text-3)' }}>h</span></span>
            <span className="stat-label">Auto-expires</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">10×</span>
            <span className="stat-label">Max downloads</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '40px' }}>
            Why SendAny
          </p>
          <div className="feature-grid">
            {[
              { icon: '⚡', title: 'Instant link', desc: 'Get your share link before the upload even completes. Copy it immediately.' },
              { icon: '🔒', title: 'Auto-deletes', desc: 'Files disappear after 24h or 10 downloads — whichever comes first.' },
              { icon: '📦', title: 'Any file type', desc: 'Images, videos, ZIPs, PDFs, code archives — whatever you need to share.' },
              { icon: '🚫', title: 'No account', desc: 'Zero signup. No email. No cookies tracking you across the web.' },
              { icon: '⚙️', title: 'Direct storage', desc: 'Files go straight to Cloudflare R2. No middleman, no extra copies.' },
              { icon: '📱', title: 'Works everywhere', desc: 'Mobile-first design. Upload from your phone, share the link anywhere.' },
            ].map((f) => (
              <div className="feature-card" key={f.title}>
                <div className="feature-icon">{f.icon}</div>
                <div className="feature-title">{f.title}</div>
                <div className="feature-desc">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
