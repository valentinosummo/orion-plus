import { NextResponse } from 'next/server'
import { createClient as createSupabase } from '@/lib/supabase/server'
import { getMux } from '@/lib/mux/client'

export async function POST() {
  const supabase = createSupabase()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const upload = await getMux().video.uploads.create({
    cors_origin: process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000',
    new_asset_settings: {
      playback_policy: ['signed'],
      mp4_support: 'capped-1080p',
    },
  })

  return NextResponse.json({
    uploadId: upload.id,
    url: upload.url,
  })
}
