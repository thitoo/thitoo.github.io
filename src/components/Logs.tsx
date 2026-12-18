import { ArrowRight } from '@/components/icons'
import { Kicker, Page, PageHeading } from '@/components/Page'
import { logs } from '@/data/profile'

export function Logs({ seen }: { seen: boolean }) {
  return (
    <Page index={5} seen={seen}>
      <Kicker index={5} />
      <PageHeading index={5}>// captain's log</PageHeading>
      <p className="rise r3 mt-3 text-[clamp(15px,0.3vw+12px,17px)] text-muted">
        Notes from the build: AI-augmented development, learning Go, and shipping products people enjoy.
      </p>
      <ol className="mt-7 border-t border-line">
        {/* Phones show the 4 latest logs so the page fits one screen. */}
        {logs.map((log, i) => {
          const body = (
            <>
              <span className="w-14 flex-none text-sm text-accent">{log.number}</span>
              <span className="min-w-0 flex-1">
                <span className="block text-base font-bold text-fg">{log.title}</span>
                <span className="mt-1 flex gap-3 text-xs">
                  <span className="text-accent">{log.tag}</span>
                  <span className="text-muted">{log.date}</span>
                </span>
              </span>
              {log.href && <ArrowRight size={18} />}
            </>
          )
          return (
            <li key={log.number} className={`rise r${Math.min(i + 3, 6)} border-b border-line ${i >= 4 ? 'max-sm:hidden' : ''}`}>
              {log.href ? (
                <a href={log.href} className="flex items-center gap-2 py-4 text-accent hover:bg-halo">
                  {body}
                </a>
              ) : (
                <div className="flex items-center gap-2 py-4 text-accent">{body}</div>
              )}
            </li>
          )
        })}
      </ol>
    </Page>
  )
}
