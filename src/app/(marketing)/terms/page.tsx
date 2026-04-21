import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'SendAny terms of service.',
}

export default function TermsPage() {
  return (
    <div style={{ minHeight: '100dvh', paddingTop: '80px' }}>
      <div className="container" style={{ paddingTop: '64px', paddingBottom: '80px' }}>
        <div style={{ padding: '48px 0 40px', borderBottom: '1px solid var(--border)', marginBottom: '48px' }}>
          <p className="page-tag">Terms of Service</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 400, lineHeight: 1.15, color: 'var(--text)', marginBottom: '12px' }}>
            Terms of Service
          </h1>
          <p style={{ fontSize: '14px', color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>Last updated: July 2025</p>
        </div>

        <div className="prose">
          <h2>Acceptance</h2>
          <p>
            By using SendAny you agree to these terms. If you do not agree, do not use the service.
          </p>

          <h2>The service</h2>
          <p>
            SendAny is a temporary file hosting service. Files are deleted automatically after 24 hours or 10 downloads. 
            The service is provided as-is with no uptime guarantees.
          </p>

          <h2>Prohibited content</h2>
          <p>You may not upload:</p>
          <ul>
            <li>Child sexual abuse material or any content that sexualizes minors</li>
            <li>Malware, ransomware, viruses, or other malicious software</li>
            <li>Content that violates applicable laws in your jurisdiction</li>
            <li>Copyrighted material you do not have the right to distribute</li>
            <li>Private personal data of individuals without their consent</li>
          </ul>

          <h2>No warranty</h2>
          <p>
            SendAny is provided "as is" without warranty of any kind. We do not guarantee that files will be available 
            for the full 24-hour period, or that the service will be uninterrupted. Do not rely on SendAny as your only copy of important files.
          </p>

          <h2>Limitation of liability</h2>
          <p>
            To the fullest extent permitted by law, SendAny is not liable for any indirect, incidental, or consequential damages 
            arising from use of the service or loss of uploaded files.
          </p>

          <h2>Enforcement</h2>
          <p>
            We reserve the right to remove files that violate these terms. Persistent abuse may result in rate limiting. 
            Report abuse to <a href="mailto:abuse@sendany.app">abuse@sendany.app</a>.
          </p>

          <h2>Changes</h2>
          <p>
            We may update these terms at any time. Continued use of the service after changes constitutes acceptance.
          </p>
        </div>
      </div>
    </div>
  )
}
