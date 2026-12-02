import { BurstButton, BurstLabel, BurstSvg } from './styles'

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

const BURST_PATHS = {
  spiky:
    'M110 8 L128 34 L162 14 L162 46 L202 38 L184 72 L214 92 L180 106 L198 140 L160 132 L158 164 L126 140 L104 166 L90 136 L52 152 L60 116 L18 116 L46 90 L16 62 L58 64 L54 26 L90 44 Z',
  jagged:
    'M108 6 L132 38 L178 16 L172 56 L214 60 L182 88 L208 122 L166 120 L170 162 L130 138 L104 168 L88 134 L42 154 L54 114 L10 102 L46 80 L22 44 L66 52 L72 14 L96 42 Z',
}

export const ComicBurst = ({
  text,
  variant = 'yellow',
  rotation = -8,
  size = 'md',
  onClick,
  className,
  ariaLabel,
}: ComicBurstProps) => {
  const path =
    variant === 'cyan' || variant === 'purple'
      ? BURST_PATHS.jagged
      : BURST_PATHS.spiky

  return (
    <BurstButton
      type='button'
      $variant={variant}
      $rotation={rotation}
      $size={size}
      onClick={onClick}
      className={className}
      aria-label={ariaLabel ?? text}
    >
      <BurstSvg viewBox='0 0 220 175' aria-hidden='true'>
        <path className='burst-shadow' d={path} transform='translate(5 6)' />
        <path className='burst-shape' d={path} />
      </BurstSvg>
      <BurstLabel $variant={variant} $size={size}>
        {text}
      </BurstLabel>
    </BurstButton>
  )
}
