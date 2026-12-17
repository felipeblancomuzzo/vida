// Fondo fijo: degradado del cielo + brillo + arcos finos + grano
export default function Sky() {
  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute inset-0 transition-[background] duration-1000"
        style={{
          background:
            'linear-gradient(180deg, var(--sky-1) 0%, var(--sky-2) 35%, var(--sky-3) 70%, var(--sky-4) 100%)',
        }}
      />
      <div
        className="absolute -bottom-1/3 left-1/2 -translate-x-1/2 h-[80vh] w-[140vw] rounded-full blur-3xl opacity-70"
        style={{ background: 'radial-gradient(closest-side, var(--glow), transparent)' }}
      />

      <svg className="absolute left-1/2 top-[18vh] -translate-x-1/2 w-[150vw] max-w-[900px]" viewBox="0 0 400 400">
        <defs>
          <linearGradient id="arc" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--ink)" stopOpacity="0" />
            <stop offset="0.5" stopColor="var(--glow)" stopOpacity="0.9" />
            <stop offset="1" stopColor="var(--ink)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx="200" cy="200" r="190" fill="none" stroke="url(#arc)" strokeWidth="0.8" />
        <circle
          cx="200" cy="200" r="175" fill="none"
          stroke="var(--ink)" strokeOpacity="0.25" strokeWidth="0.8" strokeDasharray="0.5 4" strokeLinecap="round"
        />
      </svg>

      <div className="grain absolute inset-0" />
    </div>
  )
}
