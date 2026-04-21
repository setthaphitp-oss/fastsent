import { NextRequest, NextResponse } from 'next/server'
import { getFileRecord, isFileExpired } from '@/lib/db'

export const runtime = 'nodejs'

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const record = await getFileRecord(params.id)
  if (!record) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const expired = isFileExpired(record)

  return NextResponse.json({
    id: record.id,
    originalName: record.originalName,
    size: record.size,
    mimeType: record.mimeType,
    createdAt: record.createdAt,
    expiresAt: record.expiresAt,
    downloadCount: record.downloadCount,
    maxDownloads: record.maxDownloads,
    status: expired ? 'expired' : record.status,
  })
}
