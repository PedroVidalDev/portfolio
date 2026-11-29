import type * as THREE from 'three'

export type DeskAndMonitorsProps = {
  isActive: boolean
  isPortrait: boolean
  onFocusStation: () => void
}

export type CodeScreenVariant = 'left' | 'right'

export type CodeScreenTextureHandle = {
  texture: THREE.CanvasTexture
  update: (elapsed: number) => void
}

export type CodeLine = {
  indent: number
  tokens: [string, string][]
}

export type DeployStep = {
  prefix: string
  text: string
  color: string
  prefixColor: string
}
