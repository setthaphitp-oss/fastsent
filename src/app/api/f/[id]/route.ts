import { NextRequest, NextResponse } from 'next/server'
import { getFileRecord, isFileExpired, incrementDownload, updateFileRecord, deleteFileRecord } from '@/lib/db'
import { createDownloadSignedUrl, deleteObject } from '@/lib/r2'

export const runtime = 'nodejs'

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const record = await getFileRecord(params.id)

  if (!record) {
    return NextResponse.redirect(
      new URL(`/f/${params.id}?error=not_found`, process.env.NEXT_PUBLIC_APP_URL!)
    )
  }

  if (record.status === 'pending') {
    return NextResponse.redirect(
      new URL(`/f/${params.id}?error=pending`, process.env.NEXT_PUBLIC_APP_URL!)
    )
  }

  if (isFileExpired(record)) {
    // Clean up if expired
    try {
      await deleteObject(record.r2Key)
      await deleteFileRecord(record.id)
    } catch {}
    return NextResponse.redirect(
      new URL(`/f/${params.id}?error=expired`, process.env.NEXT_PUBLIC_APP_URL!)
    )
  }

  // Increment counter
  const updated = await incrementDownload(record.id)

  // If this download hit the max, schedule cleanup
  if (updated && isFileExpired(updated)) {
    // Fire and forget cleanup
    Promise.all([
      deleteObject(record.r2Key),
      updateFileRecord(record.id, { status: 'expired' }),
    ]).catch(console.error)
  }

  // Generate short-lived signed download URL
  const downloadUrl = await createDownloadSignedUrl(record.r2Key)

  return NextResponse.redirect(downloadUrl)
}
