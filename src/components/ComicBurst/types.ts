export type ComicBurstVariant = 'yellow' | 'red' | 'cyan' | 'purple'

export interface ComicBurstProps {
  text: string
  variant?: ComicBurstVariant
  rotation?: number
  size?: 'sm' | 'md' | 'lg'
  onClick?: () => void
  className?: string
  ariaLabel?: string
}
