import { Chips, Kicker, Page, PageHeading } from '@/components/Page'
import { profile } from '@/data/profile'

export function About({ seen }: { seen: boolean }) {
  return (
    <Page index={1} seen={seen}>
      <Kicker index={1} />
      <PageHeading index={1}>// about</PageHeading>
      <div className="mt-5 max-w-3xl space-y-3.5">
        {profile.about.map((paragraph) => (
          <p key={paragraph} className="rise r3 text-[clamp(15px,0.3vw+12px,17px)] leading-[1.65] text-muted">
            {paragraph}
          </p>
        ))}
      </div>
      <h3 className="rise r4 mt-8 mb-3 text-sm font-bold text-accent">// core stack</h3>
      <Chips items={profile.skills} className="rise r5" />
    </Page>
  )
}
