import Image from 'next/image'
import Link from 'next/link'
import type { FC } from 'react'

type Person = {
  id: number
  name: string
  role: string
  avatar: string
}

const people: Person[] = [
  { id: 1, name: 'Ryan Matthews', role: 'Co Founder', avatar: '/avatars/ryan.jpg' },
  { id: 2, name: 'David Parker', role: 'Co Founder', avatar: '/avatars/david.jpg' },
]

const AboutHero: FC = () => {
  return (
    <section className="relative   py-10 sm:py-16">
      <div className="flex gap-10 items-center  justify-center">
        {/* Left: Image card */}
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-[22px] ring-1 ring-white/10 shadow-2xl">
            {/* background tint to match the cool blue vibe */}
            <div className="absolute inset-0 bg-[#0b1020]" aria-hidden />
            <Image
              src="/about.jpg"   // place an image in /public/about.jpg
              alt="Team collaborating at laptops"
              width={800}
              height={560}
              priority
              className="relative z-[1] h-[360px] w-full object-cover sm:h-[420px] lg:h-[440px]"
            />
            {/* subtle inner gradient to soften corners */}
            <div
              className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(80%_60%_at_30%_10%,rgba(255,255,255,.12),transparent_70%)]"
              aria-hidden
            />
          </div>
        </div>

        {/* Right: Content */}
        <div className="lg:col-span-6 ">
          {/* Badge */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/90 ring-1 ring-white/10">
            <span>About Us</span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
            Discover Who We Are and Our <br/> Mission 
          </h2>

          {/* Copy */}
          <p className="mt-4  text-sm leading-6 text-white/70 sm:text-base">
            Discover who we are and our mission at Arise. We are a passionate team of  creative professionals  <br/>
            dedicated to crafting exceptional web design solutions. Our mission is to empower businesses with  <br/>
            innovative websites that not only captivate but also drive results.
          </p>

          {/* CTAs */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-blue-500 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/30 ring-1 ring-white/10 transition hover:brightness-110"
            >
              <span>Contact Us</span>
              <svg width="14" height="14" viewBox="0 0 24 24" className="opacity-90" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M7 7h10v10" />
              </svg>
            </Link>

            <Link
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-white/5 px-5 py-3 text-sm font-semibold text-white/90 ring-1 ring-white/10 backdrop-blur transition hover:bg-white/10"
            >
              <span>View Projects</span>
              <svg width="14" height="14" viewBox="0 0 24 24" className="opacity-90" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Founders panel */}
          <div className="mt-6 w-full max-w-xl rounded-2xl bg-white/5 p-2 ring-1 ring-white/10 backdrop-blur">
            <div className="flex flex-wrap items-center gap-2">
              {people.map((p, idx) => (
                <div key={p.id} className="flex items-center gap-2 rounded-xl bg-white/8 px-2.5 py-2 ring-1 ring-white/10">
                  <Image
                    src={p.avatar}
                    alt={p.name}
                    width={36}
                    height={36}
                    className="h-9 w-9 rounded-full object-cover ring-2 ring-white/10"
                  />
                  <div className="leading-5">
                    <div className="text-[13px] font-semibold text-white/95">{p.name}</div>
                    <div className="text-[11px] text-white/60">{p.role}</div>
                  </div>

                  {/* tiny x separator after first chip */}
                  {idx < people.length - 1 && (
                    <span className="ml-2 inline-grid h-8 w-8 place-items-center rounded-full bg-white/8 ring-1 ring-white/10 text-white/70">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 6L6 18M6 6l12 12" />
                      </svg>
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Page backdrop (dark navy) */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[#070b16]" aria-hidden />
    </section>
  )
}

export default AboutHero