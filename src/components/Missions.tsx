import { ArrowUpRight } from '@/components/icons'
import { MissionLogo } from '@/components/MissionLogo'
import { Kicker, Page, PageHeading } from '@/components/Page'
import { missions, type MissionStatus } from '@/data/profile'

const STATUS: Record<MissionStatus, { dot: string; text: string }> = {
  live: { dot: 'bg-accent', text: 'text-accent' },
  building: { dot: 'bg-building', text: 'text-building' },
  planned: { dot: 'bg-planned', text: 'text-planned' },
}

const linkClass = 'inline-flex min-h-8 items-center gap-1.5 text-sm font-bold text-accent hover:underline underline-offset-4'

export function Missions({ seen }: { seen: boolean }) {
  return (
    <Page index={3} seen={seen}>
      <Kicker index={3} />
      <PageHeading index={3}>// featured missions</PageHeading>
      <p className="rise r3 mt-3 text-[clamp(15px,0.3vw+12px,17px)] text-muted">Side projects, taken from problem to shipped.</p>
      {/* Two cards per row at every width: the handoff does this from 694px (tablet), and phones keep it too so all missions fit one screen. */}
      <div className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-3.5">
        {missions.map((m, i) => (
          <article key={i} className={`rise r${Math.min(i + 3, 6)} tight-sm flex flex-col rounded-2xl border border-line bg-card p-[18px]`}>
            {/* Phone: 32px tile and status on one row, meta hidden (a half-width card has no room, and 7 cards must fit one screen). Tablet and up: tile, meta, status in one row. */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-muted">
              <MissionLogo logo={m.logo} title={m.title} />
              <span className="min-w-0 max-sm:hidden sm:flex-1">
                mission {String(i + 1).padStart(2, '0')} · {m.kind}
              </span>
              <span className={`inline-flex items-center gap-1.5 max-sm:ml-auto ${STATUS[m.status].text}`}>
                <span className={`size-1.5 rounded-full ${STATUS[m.status].dot}`} />
                {m.status}
              </span>
            </div>
            <h3 className="mt-2.5 [overflow-wrap:anywhere] text-base font-bold text-fg sm:text-lg">{m.title}</h3>
            <p className="hide-sm mt-2 text-sm leading-relaxed text-muted">{m.description}</p>
            <ul className="hide-sm mt-3 flex flex-wrap gap-2">
              {m.tags.map((tag, k) => (
                <li key={k} className="rounded-full border border-line bg-surface px-3 py-1 text-xs text-fg">
                  {tag}
                </li>
              ))}
            </ul>
            {(m.caseStudy || m.live?.length) && (
              <div className="hide-sm mt-4 flex flex-wrap gap-x-5">
                {m.caseStudy && (
                  <a href={m.caseStudy} className={linkClass}>
                    case study
                  </a>
                )}
                {m.live?.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={linkClass}>
                    {l.label}
                    <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </Page>
  )
}
