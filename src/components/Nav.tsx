import Link from 'next/link'

export default function Nav() {
  return (
    <nav className="nav">
      <Link href="/" className="nav-logo">
        send<span style={{ color: 'var(--text-3)' }}>/</span>any
      </Link>
      <div className="nav-links">
        <Link href="/how-it-works">How it works</Link>
        <Link href="/security">Security</Link>
        <Link href="/faq">FAQ</Link>
      </div>
    </nav>
  )
}
