import { NextRequest, NextResponse } from 'next/server'
import { updateFileRecord, getFileRecord } from '@/lib/db'
import { objectExists } from '@/lib/r2'

export const runtime = 'nodejs'

export async function POST(req: NextRequest) {
  try {
    const { fileId } = await req.json()
    if (!fileId) return NextResponse.json({ error: 'Missing fileId' }, { status: 400 })

    const record = await getFileRecord(fileId)
    if (!record) return NextResponse.json({ error: 'File not found' }, { status: 404 })

    // Verify it actually landed in R2
    const exists = await objectExists(record.r2Key)
    if (!exists) return NextResponse.json({ error: 'Upload not yet complete' }, { status: 400 })

    await updateFileRecord(fileId, { status: 'ready' })
    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Upload complete error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
