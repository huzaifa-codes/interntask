import React from 'react'

type Service = { title: string; desc: string; art: 'brand' | 'uiux' | 'video' }

export default function Services() {
  // Data yahin par (map se render)
  const services: Service[] = [
    {
      title: 'Brand Identity & Logo Design',
      desc: 'Create cohesive, memorable brand identities that make you stand out.',
      art: 'brand',
    },
    {
      title: 'Web UI/UX Design',
      desc: 'Design intuitive, conversion-driven websites your customers will love.',
      art: 'uiux',
    },
    {
      title: 'Video Editing & Logo Animation',
      desc: 'Bring your brand to life with engaging visuals and animations.',
      art: 'video',
    },
  ]

  // Bigger cards: larger padding + min-height + larger radius
  const cardBase = `relative overflow-hidden rounded-[36px] border border-emerald-400/25 bg-[#0B0F1A]/95
  p-12 md:p-14 2xl:p-16 min-h-[520px] md:min-h-[560px] xl:min-h-[620px]
  shadow-[0_30px_90px_-35px_rgba(0,0,0,0.75)]
  before:content-[""] before:absolute before:inset-0 before:rounded-[inherit]
  before:bg-[radial-gradient(800px_280px_at_10%_-10%,rgba(16,185,129,0.24),transparent_70%),radial-gradient(900px_300px_at_100%_-10%,rgba(52,211,153,0.18),transparent_70%)]
  after:content-[""] after:absolute after:inset-0 after:rounded-[inherit] after:opacity-[.25] after:pointer-events-none
  after:bg-[repeating-linear-gradient(0deg,rgba(16,185,129,0.12),rgba(16,185,129,0.12)_1px,transparent_1px,transparent_24px),repeating-linear-gradient(90deg,rgba(16,185,129,0.12),rgba(16,185,129,0.12)_1px,transparent_1px,transparent_24px)]
  after:[mask-image:radial-gradient(160%_160%_at_80%_0%,black_45%,transparent)]`

  return (
    <section className="relative bg-[#0B0F1A] text-white antialiased ">
      {/* subtle emerald glow on top */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-[460px] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(16,185,129,0.18),transparent_70%)]" />
      </div>

      <div className="mx-auto max-w-[1600px] px-6">
        <h2 className="text-center text-5xl sm:text-6xl font-semibold tracking-tight text-white/95">
          Services we provide
        </h2>

        <div className="mt-16 grid gap-8 xl:gap-10 lg:grid-cols-3">
          {services.map((s, i) => (
            <article key={i} className={cardBase}>
              {/* Text */}
              <div className="relative z-10">
                <h3 className="text-[28px] sm:text-[34px] font-semibold text-white/95 leading-snug">
                  {s.title}
                </h3>
                <p className="mt-5 text-[17px] leading-7 text-emerald-100/85">
                  {s.desc}
                </p>
              </div>

              {/* BRAND GEOMETRY */}
              {s.art === 'brand' && (
                <div className="pointer-events-none absolute inset-0">
                  {/* small crosses */}
                  <div className="absolute left-[38%] top-[36%] h-3.5 w-3.5">
                    <span className="absolute left-1/2 top-0 h-3.5 w-px -translate-x-1/2 bg-emerald-200/40" />
                    <span className="absolute top-1/2 left-0 h-px w-3.5 -translate-y-1/2 bg-emerald-200/40" />
                  </div>
                  <div className="absolute left-[46%] top-[34%] h-3.5 w-3.5">
                    <span className="absolute left-1/2 top-0 h-3.5 w-px -translate-x-1/2 bg-emerald-200/40" />
                    <span className="absolute top-1/2 left-0 h-px w-3.5 -translate-y-1/2 bg-emerald-200/40" />
                  </div>

                  {/* squares top-right */}
                  <div className="absolute right-10 top-10 grid grid-cols-2 gap-3 opacity-80">
                    {[0, 1, 2, 3].map((k) => (
                      <div key={k} className="h-10 w-10 rounded-[8px] border border-emerald-300/30 bg-emerald-300/10" />
                    ))}
                  </div>

                  {/* big geometry bottom */}
                  <div className="absolute left-8 right-8 bottom-12 h-72">
                    <div className="absolute bottom-0 left-0 h-56 w-56 rounded-full border border-emerald-400/25" />
                    <div className="absolute bottom-[-14px] left-28 h-72 w-72 rounded-full border border-emerald-400/15" />
                    <div className="absolute bottom-3 left-[260px] h-44 w-44 rounded-full border border-emerald-400/25 bg-emerald-300/5" />
                    <div className="absolute bottom-0 left-[360px] h-56 w-20 bg-emerald-300/10 border border-emerald-400/25" />
                  </div>
                </div>
              )}

              {/* UI/UX ROTATED PANELS */}
              {s.art === 'uiux' && (
                <div className="pointer-events-none absolute inset-0">
                  <div className="absolute left-[14%] top-[46%] h-64 w-40 -rotate-[26deg] rounded-md border border-emerald-300/30 bg-emerald-300/10 shadow-[0_0_0_1px_rgba(16,185,129,0.15)_inset]" />
                  <div className="absolute left-[40%] top-[36%] h-[440px] w-52 -rotate-[20deg] rounded-md border border-emerald-300/30 bg-emerald-300/10" />
                  <div className="absolute right-[-3%] top-[72%] h-48 w-48 -rotate-[12deg] rounded-md border border-emerald-300/20 bg-emerald-300/5" />
                  <div className="absolute left-10 bottom-12 h-32 w-32 opacity-60 rounded-md 
                    bg-[repeating-linear-gradient(0deg,rgba(16,185,129,0.22),rgba(16,185,129,0.22)_1px,transparent_1px,transparent_16px),repeating-linear-gradient(90deg,rgba(16,185,129,0.22),rgba(16,185,129,0.22)_1px,transparent_1px,transparent_16px)]" />
                </div>
              )}

              {/* VIDEO WINDOWS */}
              {s.art === 'video' && (
                <div className="pointer-events-none absolute inset-0">
                  <div className="absolute left-[12%] bottom-20 h-48 w-[72%] rounded-lg border border-emerald-300/25 bg-emerald-300/10">
                    <div className="h-7 border-b border-emerald-300/20" />
                    <div className="absolute left-5 right-5 bottom-4 h-2 rounded bg-emerald-300/20">
                      <div className="h-full w-1/3 rounded bg-emerald-300/60" />
                    </div>
                  </div>

                  <div className="absolute left-[28%] bottom-[92px] h-40 w-[58%] rounded-lg border border-emerald-300/25 bg-emerald-300/10">
                    <div className="h-7 border-b border-emerald-300/20" />
                    <div className="absolute left-5 right-5 bottom-4 h-2 rounded bg-emerald-300/20">
                      <div className="h-full w-2/5 rounded bg-emerald-300/60" />
                    </div>
                  </div>

                  <div className="absolute right-10 top-10 grid grid-cols-2 gap-3 opacity-80">
                    <div className="h-10 w-10 rounded-[8px] border border-emerald-300/30 bg-emerald-300/10" />
                    <div className="h-10 w-10 rounded-[8px] border border-emerald-300/30 bg-emerald-300/10" />
                    <div className="h-10 w-10 rounded-[8px] border border-emerald-300/30 bg-emerald-300/10" />
                    <div className="h-10 w-10 rounded-[8px] border border-emerald-300/30 bg-emerald-300/10" />
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}