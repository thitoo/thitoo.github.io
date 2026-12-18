import { AlienHead } from '@/components/AlienHead'

const tile = 'flex size-10 shrink-0 max-sm:size-8 items-center justify-center rounded-[10px] border border-line'

/** 40px logo tile for a mission card: the alien head, an image, or the "Logo" placeholder. */
export function MissionLogo({ logo, title }: { logo?: string; title: string }) {
  if (logo === 'alien') {
    return (
      <div role="img" aria-label={`${title} logo`} className={`${tile} bg-bg`}>
        <AlienHead className="w-7 max-sm:w-5" />
      </div>
    )
  }
  if (logo) {
    return (
      <div className={`${tile} overflow-hidden bg-bg`}>
        <img src={logo} alt={`${title} logo`} width={40} height={40} loading="lazy" className="size-full object-contain p-1" />
      </div>
    )
  }
  return (
    <div aria-hidden="true" className={`${tile} bg-slot text-[10px] text-muted`}>
      Logo
    </div>
  )
}
