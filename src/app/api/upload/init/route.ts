import { NextRequest, NextResponse } from 'next/server'
import { v4 as uuidv4 } from 'uuid'
import { createUploadSignedUrl } from '@/lib/r2'
import { createFileRecord } from '@/lib/db'
import { MAX_FILE_SIZE, MAX_DOWNLOADS, EXPIRY_HOURS } from '@/lib/utils'

export const runtime = 'nodejs'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { fileName, fileSize, mimeType } = body

    if (!fileName || !fileSize || !mimeType) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    if (fileSize > MAX_FILE_SIZE) {
      return NextResponse.json({ error: 'File too large. Max 100MB.' }, { status: 413 })
    }

    const fileId = uuidv4().replace(/-/g, '').slice(0, 12)
    const ext = fileName.includes('.') ? fileName.split('.').pop() : ''
    const r2Key = `files/${fileId}${ext ? `.${ext}` : ''}`

    const signedUrl = await createUploadSignedUrl(r2Key, mimeType, fileSize)

    const now = Date.now()
    await createFileRecord({
      id: fileId,
      originalName: fileName,
      size: fileSize,
      mimeType,
      r2Key,
      createdAt: now,
      expiresAt: now + EXPIRY_HOURS * 60 * 60 * 1000,
      maxDownloads: MAX_DOWNLOADS,
    })

    const shareUrl = `${process.env.NEXT_PUBLIC_APP_URL}/f/${fileId}`

    return NextResponse.json({
      fileId,
      signedUrl,
      shareUrl,
      expiresAt: now + EXPIRY_HOURS * 60 * 60 * 1000,
    })
  } catch (err) {
    console.error('Upload init error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
