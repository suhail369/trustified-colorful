/* Re-export @gsap/react's useGSAP as the canonical hook for this project.
   All animation components should import from here, not directly from @gsap/react,
   so we have a single place to add project-wide animation defaults if needed. */
export { useGSAP } from '@gsap/react'
