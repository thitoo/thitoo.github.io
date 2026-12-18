import { Kicker, Page, PageHeading } from '@/components/Page'
import { path, profile } from '@/data/profile'

export function Path({ seen }: { seen: boolean }) {
  return (
    <Page index={4} seen={seen}>
      <Kicker index={4} />
      <PageHeading index={4}>// flight path</PageHeading>
      <p className="rise r3 hide-sm mt-3 text-[clamp(14px,0.3vw+11px,16px)] font-bold text-accent italic">“{profile.motto}”</p>
      <div className="relative mt-8">
        {/* Rail behind the stop markers. */}
        <span aria-hidden="true" className="absolute top-[7px] right-0 left-0 hidden h-px bg-line2 lg:block" />
        <ol className="relative grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {path.map((stop, i) => (
            <li key={stop.label} className={`rise r${Math.min(i + 3, 6)} relative lg:pt-6`}>
              <span
                aria-hidden="true"
                className={`absolute top-0 left-0 hidden size-4 rounded-full border-2 border-accent lg:block ${
                  i === 0 ? 'bg-accent shadow-glow' : 'bg-bg'
                }`}
              />
              <div className="tight-sm h-full rounded-2xl border border-line bg-card p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-xs">
                  <span className="text-accent">{stop.label}</span>
                  <span className="text-muted">{stop.period}</span>
                </div>
                <h3 className="mt-2 text-base leading-snug font-bold text-fg">{stop.title}</h3>
                <p className="hide-sm mt-1.5 text-xs text-muted">{stop.org}</p>
                <p className="hide-sm mt-3 text-sm leading-relaxed text-muted">{stop.summary}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Page>
  )
}
