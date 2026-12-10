import { CornerWebWrap, DanglingThread } from './styles'

export const DanglingSpiderOverlay = () => (
  <>
    <CornerWebWrap aria-hidden='true'>
      <svg viewBox='0 0 100 100' fill='none'>
        <g stroke='#ffffff' strokeWidth='2.2' strokeLinecap='round'>
          <path d='M0 0 L94 10 M0 0 L84 42 M0 0 L64 72 M0 0 L34 90 M0 0 L8 96' />
          <path d='M24 3 Q20 14 14 20 Q8 24 2 24' />
          <path d='M48 5 Q41 25 30 38 Q18 48 5 50' />
          <path d='M74 8 Q62 36 47 54 Q30 68 7 74' />
        </g>
        <g
          stroke='#111111'
          strokeWidth='1.1'
          strokeLinecap='round'
          opacity='0.65'
        >
          <path d='M0 0 L94 10 M0 0 L84 42 M0 0 L64 72 M0 0 L34 90 M0 0 L8 96' />
          <path d='M24 3 Q20 14 14 20 Q8 24 2 24' />
          <path d='M48 5 Q41 25 30 38 Q18 48 5 50' />
          <path d='M74 8 Q62 36 47 54 Q30 68 7 74' />
        </g>
      </svg>
    </CornerWebWrap>

    <DanglingThread aria-hidden='true'>
      <svg viewBox='0 0 28 84' fill='none'>
        <line
          x1='14'
          y1='0'
          x2='14'
          y2='56'
          stroke='#ffffff'
          strokeWidth='2'
          strokeDasharray='3 2'
        />
        <line x1='14' y1='0' x2='14' y2='56' stroke='#111111' strokeWidth='1' />
        <g
          fill='#111111'
          stroke='#ffffff'
          strokeWidth='2.8'
          strokeLinejoin='round'
          strokeLinecap='round'
        >
          <circle cx='14' cy='61' r='4.2' />
          <circle cx='14' cy='67.5' r='3' />
        </g>
        <g
          fill='#111111'
          stroke='#111111'
          strokeWidth='1.8'
          strokeLinecap='round'
          strokeLinejoin='round'
        >
          <circle cx='14' cy='61' r='3.8' stroke='none' />
          <circle cx='14' cy='67.5' r='2.6' stroke='none' />
          <path d='M11 61 L5 55 L3 59' fill='none' />
          <path d='M11 63 L4 62 L2 67' fill='none' />
          <path d='M11 66 L5 69 L4 74' fill='none' />
          <path d='M17 61 L23 55 L25 59' fill='none' />
          <path d='M17 63 L24 62 L26 67' fill='none' />
          <path d='M17 66 L23 69 L24 74' fill='none' />
        </g>
      </svg>
    </DanglingThread>
  </>
)
