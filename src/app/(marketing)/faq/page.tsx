import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Frequently asked questions about SendAny file sharing.',
}

const faqs = [
  {
    q: 'Do I need to create an account?',
    a: 'No. SendAny requires zero signup, no email address, no password. Upload and share instantly.',
  },
  {
    q: 'What is the maximum file size?',
    a: 'Files up to 100MB are supported. If you need to share larger files, consider compressing them into a ZIP first.',
  },
  {
    q: 'How long do files stay available?',
    a: 'Files are automatically deleted after 24 hours from upload, or after 10 downloads — whichever happens first. There is no way to extend this.',
  },
  {
    q: 'Can I delete a file before it expires?',
    a: 'Currently there is no manual deletion UI since there are no accounts. Files auto-expire promptly. If you need immediate removal, contact us.',
  },
  {
    q: 'What file types are supported?',
    a: 'Any file type — images, videos, audio, PDFs, ZIP archives, executables, code, databases, whatever you need to share.',
  },
  {
    q: 'Is my file private?',
    a: 'Anyone with the link can download the file. Links are not publicly listed or indexed. Keep your link private if your content is sensitive.',
  },
  {
    q: 'Can I share the link before the upload finishes?',
    a: 'Yes! That\'s one of SendAny\'s key features. The share link is generated the moment the upload begins. Recipients will wait briefly if they arrive before the upload completes.',
  },
  {
    q: 'What happens to my file after it expires?',
    a: 'It is permanently deleted from Cloudflare R2 object storage and all metadata is removed from our database. It cannot be recovered.',
  },
  {
    q: 'Are files encrypted?',
    a: 'Files are stored with AES-256 encryption at rest by Cloudflare R2. Transfers use TLS. We do not perform end-to-end encryption, so Cloudflare and SendAny could technically access file contents.',
  },
  {
    q: 'Is this service free?',
    a: 'Yes, completely free. No paid tiers, no limits beyond 100MB and the 24h/10-download expiry.',
  },
]

export default function FAQPage() {
  return (
    <div style={{ minHeight: '100dvh', paddingTop: '80px' }}>
      <div className="container" style={{ paddingTop: '64px', paddingBottom: '80px' }}>
        <div style={{ padding: '48px 0 40px', borderBottom: '1px solid var(--border)', marginBottom: '48px' }}>
          <p className="page-tag">FAQ</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 400, lineHeight: 1.15, color: 'var(--text)' }}>
            Common questions.
          </h1>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {faqs.map((faq, i) => (
            <div
              key={i}
              style={{
                padding: '28px 0',
                borderBottom: i < faqs.length - 1 ? '1px solid var(--border)' : 'none',
              }}
            >
              <h2 style={{
                fontSize: '16px',
                fontWeight: 500,
                color: 'var(--text)',
                marginBottom: '10px',
                fontFamily: 'var(--font-body)',
              }}>
                {faq.q}
              </h2>
              <p style={{ fontSize: '15px', color: 'var(--text-3)', lineHeight: 1.7 }}>
                {faq.a}
              </p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '48px', textAlign: 'center' }}>
          <Link href="/" className="btn btn-accent">Start sharing →</Link>
        </div>
      </div>
    </div>
  )
}
