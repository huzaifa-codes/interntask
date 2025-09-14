import Image from 'next/image'

type Step = {
  id: string
  title: string
  index: string
  bullets: string[]
  position: string // lg+ grid placement
}

const steps: Step[] = [
  {
    id: 'research',
    title: 'RESEARCH',
    index: '1/4',
    bullets: ['Client briefing', 'Competitor research', 'Target audience analysis', 'Creating personas'],
    position: 'lg:col-start-10 lg:col-span-3 lg:row-start-1 lg:row-span-2',
  },
  {
    id: 'ux',
    title: 'UX & Wireframing',
    index: '2/4',
    bullets: ['Information architecture', 'Prototyping'],
    position: 'lg:col-start-7 lg:col-span-3 lg:row-start-3 lg:row-span-2',
  },
  {
    id: 'visual',
    title: 'Visual Design',
    index: '3/4',
    bullets: ['Mood board', 'Collecting references', 'Creating the unique design'],
    position: 'lg:col-start-4 lg:col-span-3 lg:row-start-5 lg:row-span-2',
  },
  {
    id: 'testing',
    title: 'Testing',
    index: '4/4',
    bullets: ['Create interactive design', 'Present website to client'],
    position: 'lg:col-start-10 lg:col-span-3 lg:row-start-5 lg:row-span-2',
  },
]

export default function DesignProcessSection() {
  return (
    <section className="relative mx-auto w-[92vw] max-w-[1500px] py-10 sm:py-14">
      {/* Heading */}
      <div className="mb-6 flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-xl border border-[#183225] bg-[linear-gradient(160deg,#0e1512,#0a120e)] text-[#22f08b] shadow-[0_0_0_2px_rgba(34,240,139,.06)_inset,0_6px_18px_rgba(0,0,0,.35)]">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden>
            <rect x="3" y="4" width="6" height="6" rx="1"></rect>
            <rect x="10" y="4" width="4" height="4" rx="1"></rect>
            <rect x="8" y="11" width="4" height="4" rx="1"></rect>
            <rect x="14" y="10" width="6" height="6" rx="1"></rect>
            <rect x="4" y="17" width="6" height="4" rx="1"></rect>
          </svg>
        </div>
        <h2 className="text-[28px] font-semibold tracking-[.2px] text-white sm:text-[30px]">Design Process</h2>
      </div>

      {/* Mosaic layout */}
      <div
        className="relative grid grid-cols-1 gap-5 lg:grid-cols-12"
        style={{ gridAutoRows: '200px' }}
      >
        {/* Left image */}
        <div className="dp-card overflow-hidden lg:col-span-6 lg:row-span-2">
          <Image
            src="/process/team.jpg"
            alt="Team discussing around laptops"
            width={1120}
            height={700}
            priority
            className="h-[260px] w-full object-cover lg:h-full"
          />
        </div>

        {/* Cards */}
        {steps.map((step) => (
          <div key={step.id} className={`dp-card p-5 ${step.position}`}>
            {/* pixel tiles */}
            <div className="pixel-corner">
              <span></span><span className="dim"></span><span></span>
              <span className="sm"></span><span></span><span className="sm dim"></span>
              <span className="dim"></span><span className="sm"></span><span></span>
            </div>

            {/* content */}
            <div className="relative z-[1] flex items-start justify-between gap-2">
              <h3 className="text-[18px] font-semibold text-white/95">{step.title}</h3>
              <span className="text-xs text-white/60">{step.index}</span>
            </div>

            <ul className="dp-list relative z-[1] mt-6 space-y-3 text-[13.5px] text-white/80 marker:text-[#22f08b]">
              {step.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        ))}

        {/* Plus connectors (lg only) */}
        <span className="plus left-[calc(50%-12px)] top-[calc(200px*2+8px)] hidden lg:grid">+</span>
        <span className="plus left-[calc(50%+280px)] top-[calc(200px*1-12px)] hidden lg:grid">+</span>
        <span className="plus left-[calc(33.333%+80px)] top-[calc(200px*4+4px)] hidden lg:grid">+</span>
        <span className="plus left-[calc(75%+40px)] top-[calc(200px*4+4px)] hidden lg:grid">+</span>
      </div>
    </section>
  )
}