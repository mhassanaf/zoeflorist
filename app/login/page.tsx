'use client'

import { useState, useTransition, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { signIn, signUp, signInWithGoogle } from '@/app/actions/auth'

function LoginContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isLoginTab, setIsLoginTab] = useState(true)
  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')
  const [isPending, startTransition] = useTransition()
  const [showPassword, setShowPassword] = useState(false)

  // Get errors from URL redirection (e.g. from Google Auth callback failures)
  useEffect(() => {
    const errorParam = searchParams.get('error')
    if (errorParam) {
      setErrorMsg(errorParam)
    }
  }, [searchParams])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setErrorMsg('')
    setSuccessMsg('')
    
    const formData = new FormData(e.currentTarget)
    
    startTransition(async () => {
      if (isLoginTab) {
        const result = await signIn(formData)
        if (result?.error) {
          setErrorMsg(result.error)
        } else {
          setSuccessMsg('Login berhasil! Mengalihkan...')
          router.refresh()
          setTimeout(() => {
            router.push('/')
          }, 1000)
        }
      } else {
        const result = await signUp(formData)
        if (result?.error) {
          setErrorMsg(result.error)
        } else {
          setSuccessMsg('Pendaftaran berhasil! Silakan cek email Anda (jika konfirmasi email aktif) atau langsung masuk.')
          setIsLoginTab(true)
        }
      }
    })
  }

  const handleGoogleLogin = async () => {
    setErrorMsg('')
    startTransition(async () => {
      await signInWithGoogle()
    })
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center py-16 px-4 sm:px-6 lg:px-8 bg-brand-surface animate-fade-in-up">
      {/* Back Button */}
      <div className="w-full max-w-md mb-6 text-left">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 hover:bg-white text-brand-primary hover:text-brand-accent-bold border border-brand-neutral-1/20 rounded-full text-[11px] font-bold uppercase tracking-wider shadow-sm hover:shadow smooth-transition cursor-pointer group"
        >
          <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
          </svg>
          Kembali ke Beranda
        </Link>
      </div>

      <div className="max-w-md w-full space-y-8 bg-white p-8 sm:p-10 rounded-2xl shadow-sm border border-brand-neutral-1/20">
        <div>
          <h2 className="text-center font-serif text-3xl font-extrabold text-brand-primary">
            {isLoginTab ? 'Selamat Datang' : 'Buat Akun Baru'}
          </h2>
          <p className="mt-2 text-center text-sm text-brand-primary/85 font-sans">
            {isLoginTab ? 'Masuk ke portal keindahan Zoéflorist' : 'Daftar untuk menikmati layanan floral premium'}
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-brand-neutral-1/30">
          <button
            onClick={() => {
              setIsLoginTab(true)
              setErrorMsg('')
              setSuccessMsg('')
              setShowPassword(false)
            }}
            className={`flex-1 pb-4 text-center text-sm font-semibold tracking-wide border-b-2 smooth-transition cursor-pointer ${
              isLoginTab ? 'border-brand-accent-bold text-brand-accent-bold' : 'border-transparent text-brand-primary/85'
            }`}
          >
            Masuk
          </button>
          <button
            onClick={() => {
              setIsLoginTab(false)
              setErrorMsg('')
              setSuccessMsg('')
              setShowPassword(false)
            }}
            className={`flex-1 pb-4 text-center text-sm font-semibold tracking-wide border-b-2 smooth-transition cursor-pointer ${
              !isLoginTab ? 'border-brand-accent-bold text-brand-accent-bold' : 'border-transparent text-brand-primary/85'
            }`}
          >
            Daftar
          </button>
        </div>

        {errorMsg && (
          <div className="bg-brand-accent-bold/10 border border-brand-accent-bold/30 text-brand-accent-bold px-4 py-3 rounded-lg text-sm font-medium">
            {errorMsg}
          </div>
        )}

        {successMsg && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm font-medium">
            {successMsg}
          </div>
        )}

        {/* Credentials Form */}
        <form className="mt-6 space-y-6" onSubmit={handleSubmit}>
          {!isLoginTab && (
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-brand-primary">
                Nama Lengkap
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="mt-1 block w-full px-4 py-3 bg-brand-surface border border-brand-neutral-1/40 rounded-xl text-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-accent-soft smooth-transition text-sm"
                placeholder="Zoé Doe"
              />
            </div>
          )}

          <div>
            <label htmlFor="email-address" className="block text-sm font-medium text-brand-primary">
              Alamat Email
            </label>
            <input
              id="email-address"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="mt-1 block w-full px-4 py-3 bg-brand-surface border border-brand-neutral-1/40 rounded-xl text-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-accent-soft smooth-transition text-sm"
              placeholder="nama@email.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-brand-primary">
              Kata Sandi
            </label>
            <div className="relative mt-1">
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                className="block w-full pl-4 pr-12 py-3 bg-brand-surface border border-brand-neutral-1/40 rounded-xl text-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-accent-soft smooth-transition text-sm"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-brand-primary/75 hover:text-brand-accent-bold smooth-transition cursor-pointer"
                title={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
              >
                {showPassword ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={isPending}
              className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-semibold rounded-full text-white bg-brand-primary hover:bg-brand-primary/95 shadow-sm hover:shadow-md smooth-transition focus:outline-none disabled:opacity-50 cursor-pointer"
            >
              {isPending ? 'Memproses...' : isLoginTab ? 'Masuk' : 'Daftar Akun'}
            </button>
          </div>
        </form>

        {/* Google OAuth Divider */}
        <div className="relative mt-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-brand-neutral-1/30" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-brand-primary/80 font-sans">atau lanjut dengan</span>
          </div>
        </div>

        {/* Google OAuth Login Button */}
        <div className="mt-6">
          <button
            onClick={handleGoogleLogin}
            disabled={isPending}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-brand-neutral-1/40 rounded-full bg-white text-sm font-semibold text-brand-primary hover:bg-brand-surface smooth-transition shadow-sm disabled:opacity-50 cursor-pointer"
          >
            {/* Google G Logo SVG */}
            <svg className="w-5 h-5" viewBox="0 0 24 24" width="20px" height="20px">
              <path
                fill="#EA4335"
                d="M5.266 9.765A7.077 7.077 0 0 1 12 4.909c1.69 0 3.218.6 4.418 1.582l3.51-3.51C17.642 1.091 14.996 0 12 0 7.352 0 3.393 2.664 1.488 6.55l3.778 3.215z"
              />
              <path
                fill="#4285F4"
                d="M23.74 12.273c0-.796-.07-1.564-.2-2.3H12v4.618h6.586a5.626 5.626 0 0 1-2.44 3.69l3.8 3.232c2.223-2.046 3.794-5.06 3.794-9.24z"
              />
              <path
                fill="#FBBC05"
                d="M5.266 14.235L1.488 17.45c1.905 3.886 5.864 6.55 10.512 6.55 3.014 0 5.807-1.004 7.9-2.732l-3.8-3.232c-1.127.755-2.564 1.2-4.1 1.2-3.877 0-7.16-2.618-8.328-6.19a8.23 8.23 0 0 1-.406-1.841z"
              />
              <path
                fill="#34A853"
                d="M12 19.09c-3.877 0-7.16-2.618-8.328-6.19l-3.778 3.215c1.905 3.886 5.864 6.55 10.512 6.55V19.09z"
              />
            </svg>
            Masuk dengan Google
          </button>
        </div>
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="flex-grow flex items-center justify-center py-20 bg-brand-surface font-sans text-brand-primary/85">
        Memuat halaman masuk...
      </div>
    }>
      <LoginContent />
    </Suspense>
  )
}
