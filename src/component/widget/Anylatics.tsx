import React from 'react'

type Stat = { value: string; label: string }

export default function Analytics() {
  // Dynamic data yahin par
  const stats: Stat[] = [
    { value: '105+', label: 'Happy Customers' },
    { value: '35+',  label: 'Projects Completed' },
    { value: '3+',   label: 'Years of Experience' },
    { value: '41+',  label: 'Team Members' },
  ]

  const brands: string[] = ['Synergy', 'Stellar', 'Enigma', 'Spectrum']

  const cardClass = `relative overflow-hidden rounded-3xl border border-white/10 bg-[#0D1224]/60 p-8 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06),0_30px_60px_-15px_rgba(0,0,0,0.6)] backdrop-blur-xl
  before:content-[""] before:absolute before:-inset-px before:rounded-[inherit] before:pointer-events-none
  before:bg-[radial-gradient(180px_80px_at_50%_-20px,rgba(129,140,248,0.35),transparent_70%),radial-gradient(220px_110px_at_12%_-30px,rgba(56,189,248,0.25),transparent_70%),radial-gradient(220px_110px_at_88%_-30px,rgba(56,189,248,0.25),transparent_70%)]
  after:content-[""] after:absolute after:inset-0 after:rounded-[inherit] after:pointer-events-none after:opacity-20
  after:bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.14),rgba(255,255,255,0.14)_1px,transparent_1px,transparent_24px),repeating-linear-gradient(90deg,rgba(255,255,255,0.14),rgba(255,255,255,0.14)_1px,transparent_1px,transparent_24px)]
  after:[mask-image:radial-gradient(110%_140%_at_50%_-10%,black_40%,transparent_80%)]`

  return (
    <section className="relative min-h-screen bg-[#0B0F1A] text-white antialiased">
      {/* subtle page glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(99,102,241,0.25),transparent_70%)]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          {/* LEFT: 2x2 stats grid */}
          <div className="grid gap-6 sm:grid-cols-2">
            {stats.map((s, i) => (
              <div key={i} className={cardClass}>
                <div className="relative z-10">
                  <div className="text-5xl sm:text-6xl font-extrabold tracking-tight drop-shadow-[0_2px_20px_rgba(99,102,241,0.45)]">
                    {s.value}
                  </div>
                  <div className="mt-4 text-slate-300/90 text-base">{s.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT: heading + brands */}
          <div className="max-w-xl lg:justify-self-end">
            <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-indigo-200/90 backdrop-blur">
              Results &amp; Analytics
            </div>

            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
              Performance Insights and
              <br className="hidden sm:block" />
              Analytics Overview
            </h1>

            <div className="mt-8 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <p className="mt-4 text-sm font-medium text-slate-300/80">
              Trusted by Leading Brands
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-4">
              {brands.map((b) => (
                <span key={b} className="inline-flex items-center gap-2 text-slate-300/90">
                  <svg width="18" height="18" viewBox="0 0 24 24" className="text-indigo-300" fill="none" aria-hidden="true">
                    <path d="M12 3l2.2 4.6L19 9l-4.3 3.6L15.5 18 12 15.7 8.5 18l.8-5.4L5 9l4.8-1.4L12 3z" fill="currentColor" opacity=".8" />
                  </svg>
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}