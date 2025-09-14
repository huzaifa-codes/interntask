import React from 'react'

type Section = { title: string; items: string[] }
type Persona = {
  name: string
  role: string
  avatar: string
  age: string
  team: string
  location: string
  sections: Section[]
}

export default function UserPersonas() {
  // Dynamic data (edit here)
  const personas: Persona[] = [
    {
      name: 'Afrina Bonna',
      role: 'Co‑Founder & Managing Director at a Bertobaset',
      avatar: 'https://i.pravatar.cc/120?img=65',
      age: '24',
      team: '5–10 people',
      location: 'Dhaka, Bangladesh',
      sections: [
        {
          title: 'Goals',
          items: [
            'Launch a professional‑looking website fast',
            'Attract clients through case studies and portfolio',
            'Position agency as premium and trustworthy',
          ],
        },
        {
          title: 'Needs',
          items: [
            'Limited time to design from scratch',
            'Doesn’t have an in‑house UI designer',
            'Wants something modern yet easy to customize',
          ],
        },
        {
          title: 'How Blad HQ Helps',
          items: [
            'Ready‑to‑use layout and branding system',
            'Quick setup with modular components',
            'Easily adapts the kit to his brand without hiring a large team',
          ],
        },
      ],
    },
    {
      name: 'Juber Amin',
      role: 'Solo UI/UX Designer & Webflow Developer',
      avatar: 'https://i.pravatar.cc/120?img=12',
      age: '32',
      team: '1–2 (freelancer/partnered)',
      location: 'Lahore, PK',
      sections: [
        {
          title: 'Goals',
          items: [
            'Launch a professional‑looking website fast',
            'Attract clients through case studies and portfolio',
            'Position agency as premium and trustworthy',
          ],
        },
        {
          title: 'Frustrations',
          items: [
            'Limited time to design from scratch',
            'Doesn’t have an in‑house UI designer',
            'Wants something modern yet easy to customize',
          ],
        },
        {
          title: 'How Blad HQ Helps',
          items: [
            'Ready‑to‑use layout and branding system',
            'Quick setup with modular components',
            'Easily adapts the kit to his brand without hiring a large team',
          ],
        },
      ],
    },
  ]

  const card =
    'relative overflow-hidden rounded-3xl bg-neutral-900   p-6 sm:p-8  md:p-10 shadow-[0_50px_120px_-60px_rgba(0,0,0,0.85)] ' +
    'before:content-[""] before:absolute before:inset-0 before:rounded-[inherit] before:pointer-events-none ' +
    'before:bg-[radial-gradient(900px_340px_at_0%_-10%,rgba(163,230,53,0.08),transparent_65%)]'

  return (
    <section className="relative  text-white py-24 md:py-32">
      {/* dotted vertical guide like reference */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'repeating-linear-gradient(90deg, transparent 0 120px, rgba(255,255,255,0.08) 120px 121px)',
          maskImage:
            'repeating-linear-gradient(0deg, black 0 10px, transparent 10px 26px)',
          WebkitMaskImage:
            'repeating-linear-gradient(0deg, black 0 10px, transparent 10px 26px)',
          opacity: 0.26,
        }}
      />

      <div className="mx-auto max-w-[1400px] px-6">
        {/* Big split heading */}
        <div className="relative flex items-end justify-center gap-4 md:gap-8">
          <h2 className="text-[64px] sm:text-[88px] md:text-[112px] leading-[0.9] font-light tracking-tight text-white/95">
            User
          </h2>
         <svg
  width="220"
  height="100"
  viewBox="0 0 200 100"
  className="mb-4 hidden sm:block"
  aria-hidden="true"
>
  <path
    d="M5 60 C 100 10, 180 10, 215 60"
    stroke="rgba(255,255,255,0.65)"
    strokeWidth="4"
    fill="none"
  />
</svg>
          <h2 className="text-[64px] relative top-[110px] left-8 sm:text-[88px] md:text-[112px] leading-[0.9] font-light tracking-tight text-white/90">
            Personas
          </h2>
        </div>

        {/* Two persona cards */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {personas.map((p, idx) => (
           <article
    key={idx}
    className={`${card} ${idx === 1 ? "absolute top-32 " : ""}`}
  >
              {/* header strip (rounded capsule) */}
              <div className="rounded-2xl   px-4 py-4 sm:px-6 sm:py-5 flex items-center gap-4 md:gap-5">
                <img
                  src={p.avatar}
                  alt={p.name}
                  className="h-14 w-14 sm:h-16 sm:w-16 rounded-full object-cover ring-1 ring-white/10"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-[18px] sm:text-[20px] md:text-[22px] font-semibold text-white/95">
                      {p.name}
                    </h3>
                  </div>
                  <p className="mt-1 text-[12px] sm:text-[13px] text-white/60">
                    {p.role}
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-white/55">
                    <span>
                      <span className="text-white/70">Age:</span> {p.age}
                    </span>
                    <span>{p.team}</span>
                    <span>
                      <span className="text-white/70">Location:</span> {p.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* content blocks */}
              <div className="mt-7 space-y-6 sm:space-y-7">
                {p.sections.map((s, i) => (
                  <div
                    key={i}
                    className="relative rounded-2xl px-5 py-5 sm:px-6 sm:py-6"
                  >
                    {/* lime tick at right like screenshot */}
                    <span className="absolute right-2 top-1/2 h-8 w-[3px] -translate-y-1/2 rounded-full bg-lime-400" />
                    <h4 className="text-[22px] sm:text-[30px] font-semibold text-white/92">
                      {s.title}
                    </h4>
                    <ul className="mt-4 space-y-2.5">
                      {s.items.map((it, k) => (
                        <li
                          key={k}
                          className="text-[14px] sm:text-[15px] leading-6 text-white/70"
                        >
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}