import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Security',
  description: 'How SendAny handles your files securely — direct R2 uploads, auto-deletion, and no tracking.',
}

export default function SecurityPage() {
  return (
    <div style={{ minHeight: '100dvh', paddingTop: '80px' }}>
      <div className="container" style={{ paddingTop: '64px', paddingBottom: '80px' }}>
        <div style={{ padding: '48px 0 40px', borderBottom: '1px solid var(--border)', marginBottom: '48px' }}>
          <p className="page-tag">Security</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 400, lineHeight: 1.15, color: 'var(--text)', marginBottom: '16px' }}>
            Your files don't<br />touch our servers.
          </h1>
          <p style={{ fontSize: '16px', color: 'var(--text-3)', lineHeight: 1.7 }}>
            Here's exactly what happens to your data, with nothing hidden.
          </p>
        </div>

        <div className="prose">
          <h2>Direct-to-storage uploads</h2>
          <p>
            When you upload a file, your browser receives a pre-signed URL from Cloudflare R2 and uploads directly to their infrastructure. 
            The file bytes never pass through SendAny's backend. This means faster uploads, lower latency, and a smaller attack surface.
          </p>

          <h2>Automatic deletion</h2>
          <p>
            Files are permanently deleted after whichever happens first: 24 hours from upload, or 10 download events. 
            Deletion removes the object from R2 and purges all metadata from KV storage. There is no archive, no backup, no recovery.
          </p>

          <h2>No authentication</h2>
          <p>
            We intentionally have no user accounts. There is no password to leak, no email to phish, no profile to breach. 
            A file's share link is its only access credential — keep it private if the contents are sensitive.
          </p>

          <h2>Link-based access</h2>
          <p>
            File IDs are randomly generated 12-character strings (72 bits of entropy). They are not enumerable or guessable by brute force.
            Anyone with the link can download the file — so treat links like passwords for sensitive content.
          </p>

          <h2>What we store</h2>
          <p>
            We store the following metadata per file: original filename, file size, MIME type, upload timestamp, expiry timestamp, 
            and download count. We do not store IP addresses, user agents, or any identifying information about uploaders or downloaders.
          </p>

          <h2>Transport security</h2>
          <p>
            All connections to SendAny use HTTPS with TLS 1.2+. Connections to Cloudflare R2 use TLS. 
            R2 stores objects with AES-256 encryption at rest by default.
          </p>

          <h2>Reporting issues</h2>
          <p>
            If you discover a security vulnerability, please email <a href="mailto:security@sendany.app">security@sendany.app</a>. 
            We will respond promptly and credit responsible disclosures.
          </p>
        </div>

        <div style={{ marginTop: '48px', textAlign: 'center' }}>
          <Link href="/" className="btn btn-ghost">← Back to home</Link>
        </div>
      </div>
    </div>
  )
}
