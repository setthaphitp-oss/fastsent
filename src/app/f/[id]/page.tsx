import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getFileRecord, isFileExpired } from '@/lib/db'
import { formatBytes, getFileIcon, formatTimeLeft } from '@/lib/utils'

interface Props {
  params: { id: string }
  searchParams: { error?: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const record = await getFileRecord(params.id)
  if (!record) return { title: 'File not found | SendAny' }
  return {
    title: `${record.originalName} | SendAny`,
    description: `Download ${record.originalName} (${formatBytes(record.size)}) — shared via SendAny`,
    robots: { index: false, follow: false },
  }
}

export default async function FilePage({ params, searchParams }: Props) {
  const errorMap: Record<string, string> = {
    not_found: 'This file does not exist or has already been deleted.',
    expired: 'This file has expired. It was either downloaded 10 times or lived past its 24-hour window.',
    pending: 'This file is still uploading. Refresh in a moment.',
  }

  const errorMsg = searchParams.error ? errorMap[searchParams.error] : null

  // Fetch record (server-side)
  const record = await getFileRecord(params.id)

  if (!record && !errorMsg) notFound()

  const expired = record ? isFileExpired(record) : true
  const downloadsLeft = record ? record.maxDownloads - record.downloadCount : 0

  return (
    <div style={{ minHeight: '100dvh', paddingTop: '80px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 24px 40px' }}>
      <div style={{ width: '100%', maxWidth: '480px' }}>

        {/* Error state */}
        {(errorMsg || expired) && (
          <div className="animate-fade-up" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '48px', marginBottom: '20px', opacity: 0.4 }}>🔒</div>
            <h1 style={{ fontSize: '22px', fontWeight: 500, color: 'var(--text)', marginBottom: '12px' }}>
              {errorMsg ? 'File unavailable' : 'File expired'}
            </h1>
            <p style={{ color: 'var(--text-3)', fontSize: '15px', lineHeight: 1.6, marginBottom: '32px' }}>
              {errorMsg || 'This file has been automatically deleted. Files expire after 24 hours or 10 downloads.'}
            </p>
            <Link href="/" className="btn btn-accent">
              Share your own file →
            </Link>
          </div>
        )}

        {/* File ready to download */}
        {record && !expired && !errorMsg && (
          <div className="animate-fade-up">
            {/* File card */}
            <div className="card" style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '24px' }}>
                <div style={{ fontSize: '44px', lineHeight: 1 }}>{getFileIcon(record.mimeType)}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{
                    fontSize: '16px',
                    fontWeight: 500,
                    color: 'var(--text)',
                    wordBreak: 'break-all',
                    marginBottom: '4px',
                    lineHeight: 1.3,
                  }}>
                    {record.originalName}
                  </p>
                  <p style={{ fontSize: '13px', color: 'var(--text-3)' }}>
                    {formatBytes(record.size)}
                  </p>
                </div>
              </div>

              {/* Meta row */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1px',
                background: 'var(--border)',
                borderRadius: '8px',
                overflow: 'hidden',
                marginBottom: '24px',
              }}>
                {[
                  { label: 'Downloads left', value: `${downloadsLeft} / ${record.maxDownloads}` },
                  { label: 'Expires in', value: formatTimeLeft(record.expiresAt) },
                ].map((m) => (
                  <div key={m.label} style={{ background: 'var(--bg-3)', padding: '14px 16px' }}>
                    <p style={{ fontSize: '11px', color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.06em', fontFamily: 'var(--font-mono)', marginBottom: '4px' }}>
                      {m.label}
                    </p>
                    <p style={{ fontSize: '15px', fontWeight: 500, color: downloadsLeft <= 2 ? 'var(--red)' : 'var(--text)' }}>
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Download button — hits /api/f/[id] which redirects to signed URL */}
              <a
                href={`/api/f/${record.id}`}
                className="btn btn-accent"
                style={{ width: '100%', fontSize: '15px', padding: '14px', borderRadius: 'var(--radius)' }}
              >
                ↓ Download file
              </a>
            </div>

            {/* Warning if few downloads left */}
            {downloadsLeft <= 2 && (
              <div style={{
                background: 'var(--red-dim)',
                border: '1px solid rgba(255,71,71,0.2)',
                borderRadius: 'var(--radius)',
                padding: '12px 16px',
                fontSize: '13px',
                color: 'var(--red)',
                marginBottom: '16px',
              }}>
                ⚠ Only {downloadsLeft} download{downloadsLeft !== 1 ? 's' : ''} remaining before this file is permanently deleted.
              </div>
            )}

            {/* Disclaimer */}
            <p style={{ fontSize: '12px', color: 'var(--text-3)', textAlign: 'center', lineHeight: 1.6 }}>
              By downloading, you accept that this file was shared by a third party.{' '}
              <Link href="/terms" style={{ color: 'var(--text-3)', textDecoration: 'underline' }}>Terms</Link>
            </p>
          </div>
        )}

        {/* Pending state */}
        {record && record.status === 'pending' && !errorMsg && (
          <div className="animate-fade-up" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '32px', marginBottom: '16px' }}>⏳</div>
            <p style={{ color: 'var(--text-2)', marginBottom: '16px' }}>Upload in progress. Refresh in a moment.</p>
            <Link href="/" style={{ color: 'var(--text-3)', fontSize: '13px' }}>← Back to home</Link>
          </div>
        )}

        {/* Back link */}
        <div style={{ textAlign: 'center', marginTop: '32px' }}>
          <Link href="/" style={{ fontSize: '13px', color: 'var(--text-3)' }}>
            ← Share your own file
          </Link>
        </div>
      </div>
    </div>
  )
}
