'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Observer } from 'gsap/Observer'
import { useGSAP } from '@gsap/react'

/* Register all free-tier GSAP plugins once at module level.
   This runs client-side only because this file has 'use client'. */
gsap.registerPlugin(ScrollTrigger, Observer, useGSAP)

export default function GSAPProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
