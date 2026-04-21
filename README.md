# SendAny

Minimal file sharing SaaS. Drop a file, get a link, share instantly. No account needed.

**Features:**
- Drag & drop upload (up to 100MB)
- Instant share link generated before upload completes
- Files stored directly in Cloudflare R2 via signed URLs
- Auto-deletes after 24h or 10 downloads (whichever comes first)
- Track download count
- Mobile-first UI
- 10 SEO pages
- No auth, no payments

## Stack

- **Framework:** Next.js 14 (App Router)
- **Deploy:** Vercel
- **Storage:** Cloudflare R2 (direct browser uploads via signed PUT URLs)
- **Database:** Vercel KV (Redis — file metadata, download counts)

## Setup

### 1. Clone & install

```bash
git clone <repo>
cd sendany
npm install
```

### 2. Cloudflare R2

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com) → R2
2. Create a bucket (e.g., `sendany-files`)
3. **CORS policy** — add this to your bucket's CORS settings:

```json
[
  {
    "AllowedOrigins": ["https://yourdomain.com", "http://localhost:3000"],
    "AllowedMethods": ["PUT", "GET"],
    "AllowedHeaders": ["Content-Type", "Content-Length"],
    "MaxAgeSeconds": 3600
  }
]
```

4. Create an **API Token** with R2 Object Read & Write permissions
5. Note your Account ID, Access Key ID, Secret Access Key

### 3. Vercel KV

1. Go to your Vercel project → Storage → Create KV store
2. Connect it to your project — env vars are auto-injected:
   - `KV_URL`
   - `KV_REST_API_URL`
   - `KV_REST_API_TOKEN`
   - `KV_REST_API_READ_ONLY_TOKEN`

### 4. Environment variables

Create `.env.local` (for local dev):

```env
R2_ACCOUNT_ID=your_cloudflare_account_id
R2_ACCESS_KEY_ID=your_r2_access_key_id
R2_SECRET_ACCESS_KEY=your_r2_secret_access_key
R2_BUCKET_NAME=sendany-files

NEXT_PUBLIC_APP_URL=http://localhost:3000

# KV vars are auto-injected by Vercel locally via `vercel env pull`
```

In Vercel dashboard, add:
```
R2_ACCOUNT_ID
R2_ACCESS_KEY_ID
R2_SECRET_ACCESS_KEY
R2_BUCKET_NAME
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

### 5. Deploy

```bash
vercel deploy
```

## API Reference

### `POST /api/upload/init`

Initialize an upload. Returns a signed PUT URL and share link immediately.

**Body:**
```json
{
  "fileName": "report.pdf",
  "fileSize": 1048576,
  "mimeType": "application/pdf"
}
```

**Response:**
```json
{
  "fileId": "abc123def456",
  "signedUrl": "https://...",
  "shareUrl": "https://yourdomain.com/f/abc123def456",
  "expiresAt": 1720000000000
}
```

### `POST /api/upload/complete`

Mark upload as ready (call after XHR PUT to R2 succeeds).

**Body:** `{ "fileId": "abc123def456" }`

### `GET /api/file/{id}`

Get file metadata (no download).

### `GET /api/f/{id}`

Increment download count and redirect to a 5-minute signed GET URL.

## File lifecycle

```
Upload → pending → (upload completes) → ready → (24h or 10 downloads) → expired + deleted
```

## Project structure

```
src/
├── app/
│   ├── page.tsx                    # Home + upload widget
│   ├── layout.tsx                  # Root layout + metadata
│   ├── not-found.tsx
│   ├── sitemap.ts
│   ├── robots.ts
│   ├── globals.css
│   ├── f/[id]/page.tsx             # Download page
│   ├── api/
│   │   ├── upload/init/route.ts
│   │   ├── upload/complete/route.ts
│   │   ├── file/[id]/route.ts
│   │   └── f/[id]/route.ts         # Download redirect
│   └── (marketing)/
│       ├── about/page.tsx
│       ├── blog/page.tsx
│       ├── faq/page.tsx
│       ├── how-it-works/page.tsx
│       ├── pricing/page.tsx
│       ├── privacy/page.tsx
│       ├── security/page.tsx
│       ├── status/page.tsx
│       └── terms/page.tsx
├── components/
│   ├── Nav.tsx
│   ├── Footer.tsx
│   └── UploadWidget.tsx            # Core upload UI
└── lib/
    ├── r2.ts                       # R2 client + signed URLs
    ├── db.ts                       # Vercel KV wrapper
    └── utils.ts                    # Helpers + constants
```
