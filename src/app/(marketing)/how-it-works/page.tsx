import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'How it works',
  description: 'Learn how SendAny works — instant file sharing with no account required.',
}

const steps = [
  {
    num: '01',
    title: 'Drop or select your file',
    desc: 'Drag and drop any file onto the upload zone, or click to browse. Any file type up to 100MB is supported — images, videos, archives, documents, code, anything.',
  },
  {
    num: '02',
    title: 'Get your link instantly',
    desc: 'The moment your upload starts, SendAny generates a permanent share link. You can copy it and send it before the upload even finishes — the recipient just waits a moment if they arrive early.',
  },
  {
    num: '03',
    title: 'Share the link',
    desc: 'Paste the link in any message — Slack, email, iMessage, Discord, anywhere. The recipient clicks it and gets a clean download page with file details and a single download button.',
  },
  {
    num: '04',
    title: 'File auto-deletes',
    desc: 'After 24 hours or 10 downloads (whichever comes first), the file is permanently deleted from storage. No cleanup needed. No lingering data.',
  },
]

export default function HowItWorksPage() {
  return (
    <div style={{ minHeight: '100dvh', paddingTop: '80px' }}>
      <div className="container" style={{ paddingTop: '64px', paddingBottom: '80px' }}>
        <div className="page-header" style={{ padding: '48px 0 40px', borderBottom: '1px solid var(--border)', marginBottom: '48px' }}>
          <p className="page-tag">How it works</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 400, lineHeight: 1.15, color: 'var(--text)' }}>
            File sharing, stripped to its essence.
          </h1>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          {steps.map((s, i) => (
            <div
              key={s.num}
              style={{
                display: 'grid',
                gridTemplateColumns: '64px 1fr',
                gap: '24px',
                padding: '32px 0',
                borderBottom: i < steps.length - 1 ? '1px solid var(--border)' : 'none',
                alignItems: 'flex-start',
              }}
            >
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--accent)', paddingTop: '2px' }}>
                {s.num}
              </span>
              <div>
                <h2 style={{ fontSize: '17px', fontWeight: 500, color: 'var(--text)', marginBottom: '10px' }}>
                  {s.title}
                </h2>
                <p style={{ fontSize: '15px', color: 'var(--text-3)', lineHeight: 1.7 }}>
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '64px', padding: '32px', background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)' }}>
          <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--accent)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Technical details
          </h3>
          <p style={{ fontSize: '15px', color: 'var(--text-3)', lineHeight: 1.7 }}>
            Files upload directly to Cloudflare R2 object storage via signed URLs — meaning your data never passes through our servers. 
            File metadata (name, size, download count) is stored in Vercel KV. Download links redirect to time-limited signed R2 URLs valid for 5 minutes.
          </p>
        </div>

        <div style={{ marginTop: '40px', textAlign: 'center' }}>
          <Link href="/" className="btn btn-accent">Try it now →</Link>
        </div>
      </div>
    </div>
  )
}
