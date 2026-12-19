import { DetailsButton, DetailsPanel } from '@/components/DetailsToggle'
import { Chart, Code, Users } from '@/components/icons'
import { Chips, Kicker, Page, PageHeading } from '@/components/Page'
import { profile, toolkit } from '@/data/profile'
import { useDetails } from '@/hooks/useDetails'

const ICONS = { code: Code, chart: Chart, users: Users }

export function Toolkit({ seen }: { seen: boolean }) {
  return (
    <Page index={2} seen={seen}>
      <Kicker index={2} />
      <PageHeading index={2}>// how I work</PageHeading>
      <p className="rise r3 hide-sm mt-4 text-[clamp(15px,0.3vw+12px,17px)] text-muted">{toolkit.intro}</p>
      <div className="mt-6 flex flex-wrap gap-4">
        {toolkit.cards.map((card, i) => (
          <ToolkitCard key={card.title} card={card} index={i} />
        ))}
      </div>
      <h3 className="rise r5 mt-8 mb-3 text-sm font-bold text-accent">// tools</h3>
      <Chips items={profile.tools} className="rise r6" />
    </Page>
  )
}

function ToolkitCard({ card, index }: { card: (typeof toolkit.cards)[number]; index: number }) {
  const details = useDetails()
  const CardIcon = ICONS[card.icon]
  return (
    <article className={`rise r${index + 3} work-card flex min-w-0 flex-1 basis-60 gap-4 rounded-2xl border border-line bg-card p-5`}>
      <span className="flex size-10 flex-none items-center justify-center rounded-[10px] border border-line bg-inset text-accent">
        <CardIcon size={18} />
      </span>
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="text-base font-bold text-fg">{card.title}</h3>
        <DetailsButton details={details} />
        <DetailsPanel details={details}>
          <p className="mt-1.5 text-sm leading-relaxed text-muted max-sm:mt-2 max-sm:mb-1">{card.text}</p>
        </DetailsPanel>
      </div>
    </article>
  )
}
