import path from 'node:path'
import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '@/_vars/const'
import { safeFetchWithRedirects, SsrfValidationError } from '@/lib/url-security'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const challengeId = searchParams.get('challengeId')
    const indexStr = searchParams.get('index')
    const filename = searchParams.get('filename')

    if (!challengeId || indexStr === null) {
      return NextResponse.json({ error: 'Missing required parameters' }, { status: 400 })
    }

    const index = parseInt(indexStr, 10)
    if (isNaN(index) || index < 0) {
      return NextResponse.json({ error: 'Invalid index parameter' }, { status: 400 })
    }

    // Get auth token from request to respect Row Level Security (RLS)
    const authorization = request.headers.get('authorization') || ''
    const [scheme, token] = authorization.split(' ')
    const bearerToken = scheme?.toLowerCase() === 'bearer' ? token?.trim() : ''

    const client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: { autoRefreshToken: false, persistSession: false },
      global: {
        headers: bearerToken ? { Authorization: `Bearer ${bearerToken}` } : {},
      },
    })

    const { data: challenge, error } = await client
      .from('challenges')
      .select('id, attachments, is_active')
      .eq('id', challengeId)
      .single()

    if (error || !challenge) {
      return NextResponse.json({ error: 'Challenge not found or access denied' }, { status: 404 })
    }

    const attachments = (challenge.attachments as any[]) || []
    const attachment = attachments[index]

    if (!attachment || attachment.type !== 'file' || !attachment.url) {
      return NextResponse.json({ error: 'Attachment not found' }, { status: 404 })
    }

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 30_000)

    let fileResponse: Response
    try {
      fileResponse = await safeFetchWithRedirects(String(attachment.url), {
        headers: { 'User-Agent': 'TDCTF-Downloader/1.0' },
        signal: controller.signal,
      })
    } catch (fetchErr: any) {
      clearTimeout(timeoutId)
      if (fetchErr instanceof SsrfValidationError) {
        return NextResponse.json(
          { error: `Blocked attachment URL: ${fetchErr.message}` },
          { status: 400 }
        )
      }
      if (fetchErr?.name === 'AbortError') {
        return NextResponse.json({ error: 'Upstream file fetch timed out' }, { status: 504 })
      }
      throw fetchErr
    } finally {
      clearTimeout(timeoutId)
    }

    if (!fileResponse.ok) {
      return NextResponse.json(
        { error: `Failed to download file from source (status: ${fileResponse.status})` },
        { status: 502 }
      )
    }

    if (!fileResponse.body) {
      return NextResponse.json({ error: 'No response body from source' }, { status: 502 })
    }

    const headers = new Headers()
    headers.set('Content-Type', 'application/octet-stream')
    headers.set('X-Content-Type-Options', 'nosniff')

    const rawFilename = String(attachment.name || filename || 'download')
    const baseFilename = path.basename(rawFilename).replace(/[\r\n]/g, '') || 'download'
    const safeFilename = encodeURIComponent(baseFilename).replace(/['()]/g, escape)
    headers.set('Content-Disposition', `attachment; filename*=UTF-8''${safeFilename}`)

    const contentLength = fileResponse.headers.get('content-length')
    if (contentLength) {
      headers.set('Content-Length', contentLength)
    }

    return new Response(fileResponse.body, {
      status: 200,
      headers,
    })
  } catch (error: any) {
    console.error('Error in proxy download API:', error)
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}
