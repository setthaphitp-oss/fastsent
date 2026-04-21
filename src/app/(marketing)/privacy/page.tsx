import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'SendAny privacy policy — what data we collect and how we handle it.',
}

export default function PrivacyPage() {
  const date = 'July 2025'
  return (
    <div style={{ minHeight: '100dvh', paddingTop: '80px' }}>
      <div className="container" style={{ paddingTop: '64px', paddingBottom: '80px' }}>
        <div style={{ padding: '48px 0 40px', borderBottom: '1px solid var(--border)', marginBottom: '48px' }}>
          <p className="page-tag">Privacy Policy</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 400, lineHeight: 1.15, color: 'var(--text)', marginBottom: '12px' }}>
            Privacy Policy
          </h1>
          <p style={{ fontSize: '14px', color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>Last updated: {date}</p>
        </div>

        <div className="prose">
          <h2>Information we collect</h2>
          <p>
            When you upload a file, we store: the original filename, file size in bytes, MIME type, a randomly generated file ID, 
            the upload timestamp, and a download counter. We do not collect your name, email address, IP address, or any device identifiers.
          </p>

          <h2>Information we do not collect</h2>
          <p>
            We do not use analytics trackers, advertising networks, or session cookies. We do not log requests or retain access logs. 
            We do not associate uploaded files with any user identity.
          </p>

          <h2>File storage</h2>
          <p>
            Files are stored in Cloudflare R2 object storage with encryption at rest. Files are automatically and permanently deleted 
            after 24 hours from upload, or after 10 downloads — whichever occurs first.
          </p>

          <h2>Third parties</h2>
          <p>
            We use Cloudflare (for R2 storage and CDN) and Vercel (for compute and KV database). Both providers have their own privacy 
            policies governing infrastructure-level data handling. We do not share data with any other third parties.
          </p>

          <h2>Cookies</h2>
          <p>
            SendAny does not set cookies beyond those strictly necessary for the service to function. We do not use cookies for tracking 
            or advertising.
          </p>

          <h2>Your rights</h2>
          <p>
            Since we collect no identifying information, we cannot link a file to a specific person. If you need a file removed before 
            its natural expiry, contact us at <a href="mailto:privacy@sendany.app">privacy@sendany.app</a> with the file ID and we will delete it.
          </p>

          <h2>Changes</h2>
          <p>
            We may update this policy. Changes will be posted on this page with an updated date. Continued use of the service after 
            changes constitutes acceptance of the updated policy.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about privacy: <a href="mailto:privacy@sendany.app">privacy@sendany.app</a>
          </p>
        </div>
      </div>
    </div>
  )
}
