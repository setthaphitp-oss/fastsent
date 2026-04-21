import { kv } from '@vercel/kv'

export interface FileRecord {
  id: string
  originalName: string
  size: number
  mimeType: string
  r2Key: string
  createdAt: number
  expiresAt: number
  downloadCount: number
  maxDownloads: number
  status: 'pending' | 'ready' | 'expired'
}

const FILE_PREFIX = 'file:'
const TTL_SECONDS = 60 * 60 * 25 // 25h (gives buffer after 24h delete)

export async function createFileRecord(data: Omit<FileRecord, 'downloadCount' | 'status'>): Promise<FileRecord> {
  const record: FileRecord = {
    ...data,
    downloadCount: 0,
    status: 'pending',
  }
  await kv.set(`${FILE_PREFIX}${data.id}`, JSON.stringify(record), { ex: TTL_SECONDS })
  return record
}

export async function getFileRecord(id: string): Promise<FileRecord | null> {
  const raw = await kv.get<string>(`${FILE_PREFIX}${id}`)
  if (!raw) return null
  return typeof raw === 'string' ? JSON.parse(raw) : raw
}

export async function updateFileRecord(id: string, update: Partial<FileRecord>): Promise<FileRecord | null> {
  const record = await getFileRecord(id)
  if (!record) return null
  const updated = { ...record, ...update }
  const remaining = Math.max(0, Math.floor((record.expiresAt - Date.now()) / 1000))
  await kv.set(`${FILE_PREFIX}${id}`, JSON.stringify(updated), { ex: remaining || TTL_SECONDS })
  return updated
}

export async function incrementDownload(id: string): Promise<FileRecord | null> {
  const record = await getFileRecord(id)
  if (!record) return null
  const newCount = record.downloadCount + 1
  const shouldExpire = newCount >= record.maxDownloads
  return updateFileRecord(id, {
    downloadCount: newCount,
    status: shouldExpire ? 'expired' : record.status,
  })
}

export async function deleteFileRecord(id: string): Promise<void> {
  await kv.del(`${FILE_PREFIX}${id}`)
}

export function isFileExpired(record: FileRecord): boolean {
  if (record.status === 'expired') return true
  if (Date.now() > record.expiresAt) return true
  if (record.downloadCount >= record.maxDownloads) return true
  return false
}
