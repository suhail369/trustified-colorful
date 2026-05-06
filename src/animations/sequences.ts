import gsap from 'gsap'
import { DURATION, EASE, STAGGER } from './variants'

/* Hero entrance — call inside useGSAP with elements pre-queried */
export function heroEntrance(opts: {
  chip: Element | null
  words: (Element | null)[]
  subtext: Element | null
  search: Element | null
  stats: Element | null
}) {
  const tl = gsap.timeline({ delay: 0.05 })

  if (opts.chip) {
    tl.from(opts.chip, { opacity: 0, scale: 0.9, duration: DURATION.fast, ease: EASE.out }, 0)
  }

  tl.from(
    opts.words.filter(Boolean),
    {
      opacity: 0,
      y: 80,
      duration: DURATION.slow,
      stagger: STAGGER.tight,
      ease: EASE.outStrong,
    },
    0.1
  )

  if (opts.subtext) {
    tl.from(
      opts.subtext,
      { opacity: 0, y: 20, duration: DURATION.base, ease: EASE.out },
      '-=0.45'
    )
  }

  if (opts.search) {
    tl.from(
      opts.search,
      { opacity: 0, y: 20, duration: DURATION.base, ease: EASE.out },
      '-=0.35'
    )
  }

  if (opts.stats) {
    tl.from(
      opts.stats,
      { opacity: 0, y: 16, duration: DURATION.fast, ease: EASE.out },
      '-=0.25'
    )
  }

  return tl
}

/* Counter animation for proof numbers */
export function countUp(
  el: HTMLSpanElement,
  target: number,
  scrollTrigger: gsap.DOMTarget
) {
  const obj = { val: 0 }
  return gsap.to(obj, {
    val: target,
    duration: 2,
    ease: 'power1.out',
    onUpdate() {
      el.textContent = Math.round(obj.val).toString()
    },
    scrollTrigger: {
      trigger: scrollTrigger,
      start: 'top 75%',
    },
  })
}
