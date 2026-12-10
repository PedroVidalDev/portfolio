export type SymbioteTransitionDirection = 'to-dark' | 'to-light'

export interface SymbioteTransitionProps {
  active: boolean
  direction: SymbioteTransitionDirection
  onMidpoint: () => void
  onComplete: () => void
}

export interface TendrilBranch {
  attachAt: number
  side: -1 | 1
  angleOffset: number
  lengthRatio: number
  thicknessRatio: number
  wavePhase: number
}

export interface SymbioteTendril {
  origin: 'bottom' | 'top' | 'left' | 'right'
  startPos: number
  drift: number
  reach: number
  baseThickness: number
  waveAmp: number
  waveFreq: number
  wavePhase: number
  delay: number
  speed: number
  branches: TendrilBranch[]
}

export interface SymbioteDroplet {
  x: number
  y: number
  radius: number
  appearAt: number
  driftX: number
  driftY: number
}
