import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="footer-logo">send/any</span>
        <nav className="footer-links">
          <Link href="/about">About</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/security">Security</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/status">Status</Link>
        </nav>
      </div>
    </footer>
  )
}
