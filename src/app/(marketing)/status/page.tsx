import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'System Status',
  description: 'SendAny system status and uptime.',
}

const components = [
  { name: 'File uploads', status: 'operational' },
  { name: 'File downloads', status: 'operational' },
  { name: 'API endpoints', status: 'operational' },
  { name: 'Cloudflare R2 storage', status: 'operational' },
  { name: 'Vercel KV (metadata)', status: 'operational' },
]

const statusColor: Record<string, string> = {
  operational: 'var(--green)',
  degraded: '#f59e0b',
  outage: 'var(--red)',
}

const statusLabel: Record<string, string> = {
  operational: 'Operational',
  degraded: 'Degraded',
  outage: 'Outage',
}

export default function StatusPage() {
  const allGood = components.every((c) => c.status === 'operational')

  return (
    <div style={{ minHeight: '100dvh', paddingTop: '80px' }}>
      <div className="container" style={{ paddingTop: '64px', paddingBottom: '80px' }}>
        <div style={{ padding: '48px 0 40px', borderBottom: '1px solid var(--border)', marginBottom: '48px' }}>
          <p className="page-tag">System Status</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '8px' }}>
            <span style={{
              width: '12px', height: '12px', borderRadius: '50%',
              background: allGood ? 'var(--green)' : 'var(--red)',
              boxShadow: allGood ? '0 0 0 4px rgba(77,255,180,0.2)' : '0 0 0 4px rgba(255,71,71,0.2)',
              display: 'inline-block',
              flexShrink: 0,
            }} />
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 400, color: 'var(--text)' }}>
              {allGood ? 'All systems operational' : 'Some systems affected'}
            </h1>
          </div>
          <p style={{ fontSize: '13px', color: 'var(--text-3)', fontFamily: 'var(--font-mono)', marginLeft: '26px' }}>
            Updated: {new Date().toUTCString()}
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          {components.map((c, i) => (
            <div
              key={c.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '20px 0',
                borderBottom: i < components.length - 1 ? '1px solid var(--border)' : 'none',
              }}
            >
              <span style={{ fontSize: '15px', color: 'var(--text-2)' }}>{c.name}</span>
              <span className="badge" style={{
                borderColor: `${statusColor[c.status]}40`,
                color: statusColor[c.status],
                background: `${statusColor[c.status]}15`,
              }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: statusColor[c.status], display: 'inline-block' }} />
                {statusLabel[c.status]}
              </span>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '48px', background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '24px' }}>
          <p style={{ fontSize: '13px', color: 'var(--text-3)', lineHeight: 1.7 }}>
            For infrastructure status, refer to{' '}
            <a href="https://www.cloudflarestatus.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>
              Cloudflare Status
            </a>{' '}
            and{' '}
            <a href="https://www.vercel-status.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>
              Vercel Status
            </a>.
            Report issues to <a href="mailto:support@sendany.app" style={{ color: 'var(--accent)' }}>support@sendany.app</a>.
          </p>
        </div>
      </div>
    </div>
  )
}
