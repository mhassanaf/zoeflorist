import { NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const next = searchParams.get('next') ?? '/'

  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) {
      // Auto-create/heal user profile immediately upon successful login/callback
      try {
        const { data: { user } } = await supabase.auth.getUser()
        if (user) {
          const { data: profile, error: profileError } = await supabase
            .from('profiles')
            .select('id')
            .eq('id', user.id)
            .maybeSingle()

          if (profileError) {
            console.error('Error checking profile in OAuth callback:', profileError)
          }

          if (!profile) {
            const metadata = user.user_metadata || {}
            const name = metadata.full_name || metadata.name || user.email?.split('@')[0] || 'User'
            const { error: insertError } = await supabase
              .from('profiles')
              .insert({
                id: user.id,
                name: name,
                email: user.email,
                role: 'user',
              })
            
            if (insertError) {
              console.error('Error auto-creating profile in OAuth callback:', insertError)
            }
          }
        }
      } catch (err) {
        console.error('Unexpected error in OAuth callback profile check:', err)
      }
      return NextResponse.redirect(`${origin}${next}`)
    }
  }

  // Redirect to login page if auth fails
  return NextResponse.redirect(`${origin}/login?error=Gagal mengautentikasi pengguna menggunakan Google`)
}
