'use client'

import type { SVGProps } from 'react'

type Lane = { id: string; top: string; bottom: string }
type IconName = 'search' | 'user' | 'ui' | 'window' | 'share' | 'doc'
type Task = {
  id: string
  title: string
  lane: Lane['id']
  icon: IconName
  top: number     // px from top inside board
  width: number   // % width of chip
}

// inline icons
const Icons: Record<IconName, (p: SVGProps<SVGSVGElement>) => JSX.Element> = {
  search: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} {...p}>
      <circle cx="11" cy="11" r="6" />
      <line x1="16.5" y1="16.5" x2="21" y2="21" />
    </svg>
  ),
  user: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} {...p}>
      <circle cx="12" cy="9" r="3.2" />
      <path d="M5.5 19c1.6-3.2 11.4-3.2 13 0" />
    </svg>
  ),
  ui: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} {...p}>
      <rect x="4" y="5" width="7" height="6" rx="1" />
      <rect x="13" y="5" width="7" height="6" rx="1" />
      <rect x="4" y="13" width="16" height="6" rx="1" />
    </svg>
  ),
  window: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} {...p}>
      <rect x="3.5" y="6" width="17" height="12" rx="2" />
      <line x1="3.5" y1="10" x2="20.5" y2="10" />
      <line x1="10" y1="6" x2="10" y2="18" />
    </svg>
  ),
  share: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} {...p}>
      <circle cx="6" cy="8" r="2.3" />
      <circle cx="18" cy="6" r="2.3" />
      <circle cx="18" cy="18" r="2.3" />
      <line x1="7.8" y1="8.8" x2="16.2" y2="6.8" />
      <line x1="7.8" y1="9.6" x2="16.2" y2="17.2" />
    </svg>
  ),
  doc: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} {...p}>
      <path d="M8 4h6l4 4v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
      <line x1="9.5" y1="12" x2="16" y2="12" />
      <line x1="9.5" y1="15.5" x2="16" y2="15.5" />
    </svg>
  ),
}

// Data inside component (single file mapping)
const lanes: Lane[] = [
  { id: 'start',    top: 'Start',    bottom: '1 Day'  },
  { id: 'research', top: 'Research', bottom: '2 Day'  },
  { id: 'work',     top: 'Work',     bottom: '1 week' },
  { id: 'testing',  top: 'Testing',  bottom: '5 Day'  },
  { id: 'final',    top: 'Final',    bottom: '2 week' },
]

const tasks: Task[] = [
  { id:'market', title:'Market Research', lane:'start',    icon:'search', top:120, width:22 },
  { id:'user',   title:'User Research',   lane:'research', icon:'user',   top:220, width:29 },
  { id:'ui',     title:'UI Design',       lane:'work',     icon:'ui',     top:300, width:25 },
  { id:'ux',     title:'UX Design',       lane:'work',     icon:'window', top:360, width:26 },
  { id:'proto',  title:'Prototyping',     lane:'testing',  icon:'share',  top:220, width:28 },
  { id:'improv', title:'Improvisation',   lane:'final',    icon:'doc',    top:330, width:30 },
]

// helper for column positions (2.5%, 22.5%, 42.5%, 62.5%, 82.5%)
const laneLeft = (laneId: string) => {
  const idx = lanes.findIndex(l => l.id === laneId)
  const base = 2.5, step = 20
  return base + idx * step
}

export default function Timeline() {
  return (
    <div className="mx-auto my-10 w-[92vw] max-w-[1400px]">
      {/* header */}
      <div className="mb-6 flex items-center gap-3">
        <div className="logo-tile" aria-hidden>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
            <rect x="3" y="4" width="6" height="6" rx="1"></rect>
            <rect x="10" y="4" width="4" height="4" rx="1"></rect>
            <rect x="8" y="11" width="4" height="4" rx="1"></rect>
            <rect x="14" y="10" width="6" height="6" rx="1"></rect>
            <rect x="4" y="17" width="6" height="4" rx="1"></rect>
          </svg>
        </div>
        <h1 className="text-[32px] font-semibold tracking-[.2px]">Timeline</h1>
      </div>

      {/* board */}
      <section className="tl-board">
        {/* vertical dashed lines + labels */}
        {lanes.map((lane, i) => {
          const left = 2.5 + i * 20
          return (
            <div key={lane.id}>
              <div
                className="absolute top-[64px] bottom-[64px] border-l border-dashed opacity-75"
                style={{ left: `${left}%`, borderColor: 'var(--line)' }}
              />
              <div
                className="absolute -translate-x-1/2 text-[12px]"
                style={{ left: `${left}%`, top: '24px', color: 'var(--muted)' }}
              >
                {lane.top}
              </div>
              <div
                className="absolute -translate-x-1/2 text-[12px]"
                style={{ left: `${left}%`, bottom: '24px', color: 'var(--muted)' }}
              >
                {lane.bottom}
              </div>
            </div>
          )
        })}

        {/* tasks */}
        {tasks.map((t) => {
          const Icon = Icons[t.icon]
          return (
            <div
              key={t.id}
              className="task"
              style={{ left: `${laneLeft(t.lane)}%`, top: `${t.top}px`, width: `${t.width}%` }}
            >
              <div className="dot">
                <Icon className="h-[18px] w-[18px]" />
              </div>
              <div className="title">{t.title}</div>
            </div>
          )
        })}
      </section>
    </div>
  )
}