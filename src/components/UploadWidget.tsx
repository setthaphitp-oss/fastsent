'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { formatBytes, getFileIcon, MAX_FILE_SIZE } from '@/lib/utils'

type Phase = 'idle' | 'ready' | 'uploading' | 'done' | 'error'

interface UploadResult {
  fileId: string
  shareUrl: string
  expiresAt: number
}

export default function UploadWidget() {
  const [phase, setPhase] = useState<Phase>('idle')
  const [file, setFile] = useState<File | null>(null)
  const [progress, setProgress] = useState(0)
  const [result, setResult] = useState<UploadResult | null>(null)
  const [error, setError] = useState('')
  const [dragging, setDragging] = useState(false)
  const [copied, setCopied] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const xhrRef = useRef<XMLHttpRequest | null>(null)

  const reset = () => {
    if (xhrRef.current) xhrRef.current.abort()
    setPhase('idle')
    setFile(null)
    setProgress(0)
    setResult(null)
    setError('')
    setCopied(false)
  }

  const handleFile = useCallback((f: File) => {
    if (f.size > MAX_FILE_SIZE) {
      setError(`File too large. Max size is 100MB. Your file: ${formatBytes(f.size)}`)
      setPhase('error')
      return
    }
    setFile(f)
    setPhase('ready')
    setError('')
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    const f = e.dataTransfer.files[0]
    if (f) handleFile(f)
  }, [handleFile])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    if (!e.currentTarget.contains(e.relatedTarget as Node)) setDragging(false)
  }, [])

  const startUpload = useCallback(async () => {
    if (!file) return
    setPhase('uploading')
    setProgress(0)

    try {
      // Step 1: Initialize — get fileId + signed URL immediately
      const initRes = await fetch('/api/upload/init', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileName: file.name,
          fileSize: file.size,
          mimeType: file.type || 'application/octet-stream',
        }),
      })

      if (!initRes.ok) {
        const { error } = await initRes.json()
        throw new Error(error || 'Failed to initialize upload')
      }

      const { fileId, signedUrl, shareUrl, expiresAt } = await initRes.json()

      // Step 2: Set share link immediately (before upload completes)
      setResult({ fileId, shareUrl, expiresAt })

      // Step 3: Upload directly to R2 with progress
      await new Promise<void>((resolve, reject) => {
        const xhr = new XMLHttpRequest()
        xhrRef.current = xhr
        xhr.open('PUT', signedUrl)
        xhr.setRequestHeader('Content-Type', file.type || 'application/octet-stream')

        xhr.upload.onprogress = (e) => {
          if (e.lengthComputable) setProgress(Math.round((e.loaded / e.total) * 100))
        }

        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) resolve()
          else reject(new Error(`Upload failed: ${xhr.statusText}`))
        }

        xhr.onerror = () => reject(new Error('Network error during upload'))
        xhr.onabort = () => reject(new Error('Upload cancelled'))
        xhr.send(file)
      })

      // Step 4: Mark as ready
      await fetch('/api/upload/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fileId }),
      })

      setProgress(100)
      setPhase('done')
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Upload failed'
      if (msg === 'Upload cancelled') return
      setError(msg)
      setPhase('error')
    }
  }, [file])

  const copyLink = useCallback(() => {
    if (!result) return
    navigator.clipboard.writeText(result.shareUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }, [result])

  // Auto-start when file is ready and user drops (not for manual select)
  // We show a confirm step instead so user sees file info first

  const timeLeft = result ? Math.max(0, Math.floor((result.expiresAt - Date.now()) / 3600000)) : 24

  return (
    <div style={{ width: '100%', maxWidth: '560px', margin: '0 auto' }}>
      {/* Drop Zone */}
      {(phase === 'idle' || phase === 'ready') && !result && (
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => phase === 'idle' && inputRef.current?.click()}
          style={{
            border: `2px dashed ${dragging ? 'var(--accent)' : phase === 'ready' ? 'var(--border-hover)' : 'var(--border)'}`,
            borderRadius: 'var(--radius-lg)',
            padding: '48px 32px',
            textAlign: 'center',
            cursor: phase === 'idle' ? 'pointer' : 'default',
            background: dragging ? 'var(--accent-dim-2)' : 'var(--bg-2)',
            transition: 'all 0.2s ease',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <input
            ref={inputRef}
            type="file"
            style={{ display: 'none' }}
            onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
          />

          {phase === 'idle' && (
            <div className="animate-fade-up">
              <div style={{ fontSize: '48px', marginBottom: '16px', opacity: 0.4 }}>↑</div>
              <p style={{ fontSize: '16px', color: 'var(--text-2)', marginBottom: '8px', fontWeight: 500 }}>
                Drop any file here
              </p>
              <p style={{ fontSize: '13px', color: 'var(--text-3)' }}>
                or <span style={{ color: 'var(--accent)', textDecoration: 'underline', cursor: 'pointer' }}>browse</span> · up to 100MB
              </p>
            </div>
          )}

          {phase === 'ready' && file && (
            <div className="animate-fade-up">
              <div style={{ fontSize: '40px', marginBottom: '12px' }}>{getFileIcon(file.type)}</div>
              <p style={{ fontSize: '15px', color: 'var(--text)', fontWeight: 500, marginBottom: '4px', wordBreak: 'break-all' }}>
                {file.name}
              </p>
              <p style={{ fontSize: '13px', color: 'var(--text-3)', marginBottom: '28px' }}>
                {formatBytes(file.size)} · {file.type || 'unknown type'}
              </p>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button
                  className="btn btn-accent"
                  onClick={startUpload}
                  style={{ minWidth: '140px' }}
                >
                  Upload & Share
                </button>
                <button
                  className="btn btn-ghost"
                  onClick={(e) => { e.stopPropagation(); reset() }}
                >
                  Choose different
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Uploading State */}
      {phase === 'uploading' && file && (
        <div className="card animate-fade-up" style={{ textAlign: 'left' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '24px' }}>
            <div style={{ fontSize: '28px' }}>{getFileIcon(file.type)}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: '14px', color: 'var(--text)', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {file.name}
              </p>
              <p style={{ fontSize: '12px', color: 'var(--text-3)', marginTop: '2px' }}>
                {formatBytes(file.size)}
              </p>
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: progress === 100 ? 'var(--green)' : 'var(--accent)' }}>
              {progress}%
            </span>
          </div>

          {/* Progress bar */}
          <div style={{
            height: '3px',
            background: 'var(--border)',
            borderRadius: '2px',
            overflow: 'hidden',
            marginBottom: '24px',
            position: 'relative',
          }}>
            <div style={{
              height: '100%',
              width: `${progress}%`,
              background: 'var(--accent)',
              borderRadius: '2px',
              transition: 'width 0.3s ease',
              position: 'relative',
              overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
                animation: 'progress-shine 1.5s infinite',
              }} />
            </div>
          </div>

          {/* Share link — available immediately! */}
          {result && (
            <div>
              <p style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--green)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>
                ✓ Link ready — share now
              </p>
              <ShareLinkBox url={result.shareUrl} copied={copied} onCopy={copyLink} />
            </div>
          )}
        </div>
      )}

      {/* Done State */}
      {phase === 'done' && result && file && (
        <div className="card animate-fade-up">
          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <div style={{ fontSize: '36px', marginBottom: '12px' }}>✓</div>
            <p style={{ fontSize: '18px', fontWeight: 500, color: 'var(--text)', marginBottom: '4px' }}>
              File ready to share
            </p>
            <p style={{ fontSize: '13px', color: 'var(--text-3)' }}>
              Expires in ~{timeLeft}h · {10} downloads max
            </p>
          </div>

          <ShareLinkBox url={result.shareUrl} copied={copied} onCopy={copyLink} />

          <div style={{ display: 'flex', gap: '10px', marginTop: '16px', justifyContent: 'center' }}>
            <button className="btn btn-ghost" style={{ fontSize: '13px', padding: '8px 16px' }} onClick={reset}>
              Upload another
            </button>
            <a
              href={`/f/${result.fileId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
              style={{ fontSize: '13px', padding: '8px 16px' }}
            >
              Preview page ↗
            </a>
          </div>
        </div>
      )}

      {/* Error State */}
      {phase === 'error' && (
        <div className="animate-fade-up" style={{
          background: 'var(--red-dim)',
          border: '1px solid rgba(255,71,71,0.2)',
          borderRadius: 'var(--radius-lg)',
          padding: '24px',
          textAlign: 'center',
        }}>
          <p style={{ fontSize: '15px', color: 'var(--red)', marginBottom: '16px' }}>{error}</p>
          <button className="btn btn-ghost" onClick={reset}>Try again</button>
        </div>
      )}
    </div>
  )
}

function ShareLinkBox({ url, copied, onCopy }: { url: string; copied: boolean; onCopy: () => void }) {
  return (
    <div style={{
      display: 'flex',
      gap: '8px',
      background: 'var(--bg-3)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius)',
      padding: '4px 4px 4px 14px',
      alignItems: 'center',
    }}>
      <span style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '13px',
        color: 'var(--text-2)',
        flex: 1,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
      }}>
        {url}
      </span>
      <button
        onClick={onCopy}
        className="btn btn-accent"
        style={{
          padding: '8px 16px',
          fontSize: '13px',
          borderRadius: '6px',
          flexShrink: 0,
          background: copied ? 'var(--green)' : 'var(--accent)',
          transition: 'background 0.2s',
        }}
      >
        {copied ? '✓ Copied' : 'Copy'}
      </button>
    </div>
  )
}
