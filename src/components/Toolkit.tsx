import { Chart, Code, Users } from '@/components/icons'
import { Chips, Kicker, Page, PageHeading } from '@/components/Page'
import { profile, toolkit } from '@/data/profile'

const ICONS = { code: Code, chart: Chart, users: Users }

export function Toolkit({ seen }: { seen: boolean }) {
  return (
    <Page index={2} seen={seen}>
      <Kicker index={2} />
      <PageHeading index={2}>// how I work</PageHeading>
      <p className="rise r3 hide-sm mt-4 text-[clamp(15px,0.3vw+12px,17px)] text-muted">{toolkit.intro}</p>
      <div className="mt-6 flex flex-wrap gap-4">
        {toolkit.cards.map((card, i) => {
          const CardIcon = ICONS[card.icon]
          return (
            <article
              key={card.title}
              className={`rise r${i + 3} work-card flex min-w-0 flex-1 basis-60 gap-4 rounded-2xl border border-line bg-card p-5`}
            >
              <span className="flex size-10 flex-none items-center justify-center rounded-[10px] border border-line bg-inset text-accent">
                <CardIcon size={18} />
              </span>
              <div>
                <h3 className="text-base font-bold text-fg">{card.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{card.text}</p>
              </div>
            </article>
          )
        })}
      </div>
      <h3 className="rise r5 mt-8 mb-3 text-sm font-bold text-accent">// tools</h3>
      <Chips items={profile.tools} className="rise r6" />
    </Page>
  )
}
