import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import { createClient } from '@/utils/supabase/server'
import { ToastProvider } from '@/components/Toast'
import Link from 'next/link'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})


export const metadata: Metadata = {
  title: 'Zoéflorist — Organic Elegance Artisanal Bouquets',
  description: 'Premium boutique florist offering high-end artisanal floral arrangements and bouquets.',
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  let profile = null
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (user) {
      const { data, error } = await supabase.from('profiles').select('*').eq('id', user.id).maybeSingle()
      if (error || !data) {
        // Auto-create missing profile row (e.g. for new Google OAuth logins)
        const metadata = user.user_metadata || {}
        const name = metadata.full_name || metadata.name || user.email?.split('@')[0] || 'User'
        const { data: newProfile, error: insertError } = await supabase
          .from('profiles')
          .insert({
            id: user.id,
            name: name,
            email: user.email,
            role: 'user',
          })
          .select()
          .maybeSingle()

        if (!insertError && newProfile) {
          profile = newProfile
        } else {
          console.error('Auto-creating profile failed in layout:', insertError)
          // Fallback to minimal profile object so UI doesn't break
          profile = {
            id: user.id,
            name: name,
            email: user.email || '',
            role: 'user',
          }
        }
      } else {
        profile = data
      }
    }
  } catch (error) {
    console.error('Error loading session in layout:', error)
  }

  return (
    <html lang="id" className={`${playfair.variable} ${inter.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://wwghdjyzigqbhckaprso.supabase.co" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col bg-brand-surface text-brand-primary">
        <ToastProvider>
          {/* Navigation Bar */}
          <Navbar profile={profile} />

          {/* Page content */}
          <main className="flex-grow flex flex-col w-full max-w-full min-w-0 overflow-x-hidden">{children}</main>

        {/* Footer */}
        <footer className="bg-brand-primary text-brand-surface py-12 mt-20 border-t border-brand-primary/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="flex flex-col space-y-4">
                <span className="font-serif text-2xl font-bold tracking-tight text-brand-accent-soft">
                  Zoéflorist
                </span>
                <p className="text-sm text-brand-surface/90 max-w-xs font-sans">
                  Menyajikan keindahan alami lewat rangkaian bunga segar premium yang dirancang secara detail untuk momen berharga Anda.
                </p>
              </div>

              <div>
                <h3 className="font-serif text-lg font-semibold mb-4 text-brand-accent-soft">Navigasi</h3>
                <ul className="space-y-2 text-sm text-brand-surface/80 font-sans">
                  <li><Link href="/" className="hover:text-brand-accent-soft smooth-transition">Beranda</Link></li>
                  <li><Link href="/katalog" className="hover:text-brand-accent-soft smooth-transition">Katalog Produk</Link></li>
                  <li><Link href="/favorit" className="hover:text-brand-accent-soft smooth-transition">Koleksi Favorit</Link></li>
                  <li><Link href="/panduan" className="hover:text-brand-accent-soft smooth-transition">Panduan Pemesanan</Link></li>
                </ul>
              </div>

              <div>
                <h3 className="font-serif text-lg font-semibold mb-4 text-brand-accent-soft">Bantuan & Kontak</h3>
                <ul className="space-y-2 text-sm text-brand-surface/80 font-sans">
                  <li>Email: zoeflorist@gmail.com</li>
                  <li>WhatsApp: +62 858 1711 2126</li>
                  <li>Alamat: Jl. Cibiru Indah V No.23, Cibiru Wetan, Kec. Cileunyi, Kabupaten Bandung, Jawa Barat 40625</li>
                </ul>
              </div>

              <div>
                <h3 className="font-serif text-lg font-semibold mb-4 text-brand-accent-soft">Jam Operasional</h3>
                <p className="text-sm text-brand-surface/80 font-sans">
                  Senin - Sabtu: 08:00 - 20:00 WIB<br />
                  Minggu: 09:00 - 17:00 WIB
                </p>
              </div>
            </div>

            <div className="border-t border-brand-surface/10 mt-8 pt-6 text-center text-xs text-brand-surface/90 font-sans">
              &copy; {new Date().getFullYear()} Zoéflorist. Hak Cipta Dilindungi. Dibuat untuk UAS Pemrograman Web.
            </div>
          </div>
        </footer>
        </ToastProvider>
      </body>
    </html>
  )
}
