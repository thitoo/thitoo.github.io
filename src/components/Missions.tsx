import { DetailsButton, DetailsPanel } from '@/components/DetailsToggle'
import { ArrowUpRight } from '@/components/icons'
import { MissionLogo } from '@/components/MissionLogo'
import { Kicker, Page, PageHeading } from '@/components/Page'
import { missions, type Mission, type MissionStatus } from '@/data/profile'
import { useDetails } from '@/hooks/useDetails'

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
      {/* One column on phones (details behind a toggle) and two from 694px, as in the handoff. A long list scrolls inside the page. */}
      <div className="mt-6 grid grid-cols-1 gap-3 min-[694px]:grid-cols-2 min-[694px]:gap-3.5">
        {missions.map((m, i) => (
          <MissionCard key={i} mission={m} index={i} />
        ))}
      </div>
    </Page>
  )
}

function MissionCard({ mission: m, index: i }: { mission: Mission; index: number }) {
  const details = useDetails()
  return (
    <article className={`rise r${Math.min(i + 3, 6)} tight-sm flex flex-col rounded-2xl border border-line bg-card p-[18px]`}>
      <div className="flex items-center gap-2.5 text-xs text-muted">
        <MissionLogo logo={m.logo} title={m.title} />
        <span className="min-w-0 flex-1 leading-snug">
          <span className="block">mission {String(i + 1).padStart(2, '0')}</span>
          <span className="block">{m.kind}</span>
        </span>
        <span className={`inline-flex shrink-0 items-center gap-1.5 ${STATUS[m.status].text}`}>
          <span className={`size-1.5 rounded-full ${STATUS[m.status].dot}`} />
          {m.status}
        </span>
      </div>
      {/* On phones the toggle sits on the title row, right side. */}
      <div className="relative mt-2.5">
        <h3 className="[overflow-wrap:anywhere] text-base font-bold text-fg max-sm:pr-22 sm:text-lg">{m.title}</h3>
        <DetailsButton details={details} className="absolute top-1/2 right-0 -translate-y-1/2" />
      </div>
      <DetailsPanel details={details}>
        <p className="mt-2 text-sm leading-relaxed text-muted">{m.description}</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {m.tags.map((tag, k) => (
            <li key={k} className="rounded-full border border-line bg-surface px-3 py-1 text-xs text-fg">
              {tag}
            </li>
          ))}
        </ul>
        {(m.caseStudy || m.live?.length) && (
          <div className="mt-4 flex flex-wrap gap-x-5">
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
      </DetailsPanel>
    </article>
  )
}
