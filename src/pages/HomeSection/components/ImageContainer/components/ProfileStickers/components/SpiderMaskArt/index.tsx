export const SpiderMaskArt = () => (
  <svg viewBox='0 0 80 88' aria-hidden='true'>
    <defs>
      <clipPath id='spider-mask-clip'>
        <path d='M40 8 C60 8 70 22 69 43 C68 61 55 78 40 80 C25 78 12 61 11 43 C10 22 20 8 40 8 Z' />
      </clipPath>
    </defs>

    {/* Die-cut white vinyl outline */}
    <path
      d='M40 8 C60 8 70 22 69 43 C68 61 55 78 40 80 C25 78 12 61 11 43 C10 22 20 8 40 8 Z'
      fill='#ffffff'
      stroke='#111111'
      strokeWidth='14'
      strokeLinejoin='round'
    />
    <path
      d='M40 8 C60 8 70 22 69 43 C68 61 55 78 40 80 C25 78 12 61 11 43 C10 22 20 8 40 8 Z'
      fill='#ffffff'
      stroke='#ffffff'
      strokeWidth='9'
      strokeLinejoin='round'
    />

    {/* Red mask base + comic shadow + web lines clipped inside */}
    <g clipPath='url(#spider-mask-clip)'>
      <rect x='0' y='0' width='80' height='88' fill='#ff3b30' />
      <path
        d='M48 8 C65 14 72 34 66 56 C61 70 50 79 38 82 L75 82 L75 8 Z'
        fill='#d9231a'
        opacity='0.5'
      />

      {/* Radial web lines from bridge of nose */}
      <g stroke='#111111' strokeWidth='1.7' strokeLinecap='round' fill='none'>
        <path d='M40 42 L40 8' />
        <path d='M40 42 L40 80' />
        <path d='M40 42 L18 13' />
        <path d='M40 42 L62 13' />
        <path d='M40 42 L10 34' />
        <path d='M40 42 L70 34' />
        <path d='M40 42 L14 58' />
        <path d='M40 42 L66 58' />
        <path d='M40 42 L24 76' />
        <path d='M40 42 L56 76' />

        {/* Concentric curved web arcs */}
        <path d='M25 22 Q40 27 55 22' />
        <path d='M16 14 Q40 20 64 14' />
        <path d='M22 57 Q40 52 58 57' />
        <path d='M26 68 Q40 62 54 68' />
        <path d='M13 44 Q24 44 30 42' />
        <path d='M67 44 Q56 44 50 42' />
      </g>
    </g>

    {/* Crisp black ink border around mask */}
    <path
      d='M40 8 C60 8 70 22 69 43 C68 61 55 78 40 80 C25 78 12 61 11 43 C10 22 20 8 40 8 Z'
      fill='none'
      stroke='#111111'
      strokeWidth='3.5'
      strokeLinejoin='round'
    />

    {/* Expressive Spider-Man lenses */}
    <path
      d='M17 35 C22 29 31 32 36 42 C32 48 21 47 17 35 Z'
      fill='#ffffff'
      stroke='#111111'
      strokeWidth='4.2'
      strokeLinejoin='round'
    />
    <path
      d='M63 35 C58 29 49 32 44 42 C48 48 59 47 63 35 Z'
      fill='#ffffff'
      stroke='#111111'
      strokeWidth='4.2'
      strokeLinejoin='round'
    />
  </svg>
)
