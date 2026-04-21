import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About',
  description: 'About SendAny — the fastest way to share a file without an account.',
}

export default function AboutPage() {
  return (
    <div style={{ minHeight: '100dvh', paddingTop: '80px' }}>
      <div className="container" style={{ paddingTop: '64px', paddingBottom: '80px' }}>
        <div style={{ padding: '48px 0 40px', borderBottom: '1px solid var(--border)', marginBottom: '48px' }}>
          <p className="page-tag">About</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 400, lineHeight: 1.15, color: 'var(--text)' }}>
            Built for the friction<br />you've always hated.
          </h1>
        </div>

        <div className="prose">
          <p>
            Every other file-sharing tool asks you to sign up, verify your email, pick a plan, and install an app. 
            SendAny does not. You drop a file. You get a link. Done.
          </p>

          <p>
            We believe sharing a file should be as fast as sending a text message. No accounts means no onboarding, 
            no forgotten passwords, no inboxes full of marketing email. Just the thing you needed to do, finished in seconds.
          </p>

          <h2>Built on boring infrastructure</h2>
          <p>
            SendAny runs on Next.js deployed to Vercel, stores files in Cloudflare R2, and uses Vercel KV for metadata. 
            We chose these because they are fast, reliable, and dirt cheap to operate — which is how we can offer this for free.
          </p>

          <h2>Automatic expiry as a feature</h2>
          <p>
            Files auto-delete after 24 hours or 10 downloads. This is not a limitation — it's a deliberate design choice. 
            Temporary links reduce the surface area for abuse, keep storage costs low, and give senders peace of mind that their 
            shared file won't live forever on some server somewhere.
          </p>

          <h2>No surveillance</h2>
          <p>
            We do not log IPs. We do not track who downloads what. We do not sell data because we do not collect data worth selling.
            The only thing we store is the file itself (temporarily) and the bare minimum metadata to serve it.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '12px', marginTop: '48px', flexWrap: 'wrap' }}>
          <Link href="/" className="btn btn-accent">Try it →</Link>
          <Link href="/security" className="btn btn-ghost">Security details</Link>
        </div>
      </div>
    </div>
  )
}
