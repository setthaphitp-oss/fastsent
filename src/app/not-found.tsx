import Link from 'next/link'

export default function NotFound() {
  return (
    <div style={{
      minHeight: '100dvh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '80px 24px',
      textAlign: 'center',
    }}>
      <div>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '20px' }}>
          404
        </p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 6vw, 4rem)', fontWeight: 400, color: 'var(--text)', marginBottom: '16px' }}>
          Nothing here.
        </h1>
        <p style={{ color: 'var(--text-3)', fontSize: '15px', marginBottom: '32px' }}>
          This page doesn't exist, or the file has already expired.
        </p>
        <Link href="/" className="btn btn-accent">Back to home →</Link>
      </div>
    </div>
  )
}
