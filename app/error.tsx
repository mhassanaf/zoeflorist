'use client'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="flex-grow flex flex-col items-center justify-center p-8 bg-brand-surface min-h-[60vh] animate-fade-in">
      <div className="text-center space-y-6 max-w-md">
        <div className="w-16 h-16 rounded-full bg-brand-accent-bold/10 flex items-center justify-center mx-auto">
          <svg className="w-8 h-8 text-brand-accent-bold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h2 className="font-serif text-2xl font-bold text-brand-primary">Terjadi Kesalahan</h2>
        <p className="text-sm text-brand-primary/85 font-sans leading-relaxed">
          Maaf, terjadi kesalahan saat memuat halaman ini. Silakan coba lagi.
        </p>
        <button
          onClick={reset}
          className="bg-brand-accent-bold hover:bg-brand-accent-bold/90 text-white text-sm font-semibold py-3 px-8 rounded-full smooth-transition shadow-sm cursor-pointer"
        >
          Coba Lagi
        </button>
      </div>
    </div>
  )
}
