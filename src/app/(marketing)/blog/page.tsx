import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Thoughts on file sharing, privacy, and building minimal software.',
}

const posts = [
  {
    slug: 'why-no-accounts',
    title: 'Why we built a file sharing tool with no user accounts',
    date: 'July 12, 2025',
    desc: 'The conventional wisdom says accounts are how you retain users. We think the opposite.',
    tag: 'Product',
  },
  {
    slug: 'r2-vs-s3',
    title: 'Why Cloudflare R2 over S3 for a free tier product',
    date: 'July 5, 2025',
    desc: 'No egress fees changes everything when you\'re building something free.',
    tag: 'Engineering',
  },
  {
    slug: 'instant-share-links',
    title: 'Generating share links before upload completes',
    date: 'June 28, 2025',
    desc: 'How we use pre-signed URLs to give you a shareable link the moment you hit upload.',
    tag: 'Engineering',
  },
]

export default function BlogPage() {
  return (
    <div style={{ minHeight: '100dvh', paddingTop: '80px' }}>
      <div className="container" style={{ paddingTop: '64px', paddingBottom: '80px' }}>
        <div style={{ padding: '48px 0 40px', borderBottom: '1px solid var(--border)', marginBottom: '48px' }}>
          <p className="page-tag">Blog</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 400, lineHeight: 1.15, color: 'var(--text)' }}>
            Thoughts.
          </h1>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          {posts.map((post, i) => (
            <div
              key={post.slug}
              style={{
                padding: '32px 0',
                borderBottom: i < posts.length - 1 ? '1px solid var(--border)' : 'none',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
                <span className="badge">{post.tag}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-3)' }}>{post.date}</span>
              </div>
              <h2 style={{ fontSize: '18px', fontWeight: 500, color: 'var(--text)', marginBottom: '8px', lineHeight: 1.3 }}>
                {post.title}
              </h2>
              <p style={{ fontSize: '14px', color: 'var(--text-3)', lineHeight: 1.6 }}>
                {post.desc}
              </p>
            </div>
          ))}
        </div>

        <p style={{ marginTop: '48px', fontSize: '14px', color: 'var(--text-3)', fontStyle: 'italic' }}>
          More posts coming soon. Subscribe via <a href="mailto:hello@sendany.app" style={{ color: 'var(--accent)' }}>email</a> for updates.
        </p>
      </div>
    </div>
  )
}
