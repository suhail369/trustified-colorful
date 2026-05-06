export type BadgeVariant = 'pass' | 'fail' | 'gold' | 'nmr' | 'soft-pass' | 'soft-fail' | 'soft-gold'

export type ButtonVariant =
  | 'lime'
  | 'ink'
  | 'white'
  | 'purple'
  | 'ghost-light'
  | 'ghost-dark'

export type ButtonSize = 'sm' | 'base' | 'lg'

export interface ProductCard {
  brand: string
  title: string
  date: string
  batchId: string
  badge: BadgeVariant
  bgColor: string
}

export interface CategoryItem {
  name: string
  count: number
  slug: string
}

export interface ProcessStep {
  number: string
  heading: string
  description: string
}
