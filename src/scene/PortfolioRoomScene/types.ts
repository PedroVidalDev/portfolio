import type { HeaderSectionId } from 'components/HeaderSection'
import type { LocalizedString } from 'types/LocalizedString'

export type SurfaceId = 'experience' | 'projects' | 'contact'

export type SceneWaypoint = {
  id: HeaderSectionId
  progress: number
  position: [number, number, number]
  lookAt: [number, number, number]
  accent: string
  label: LocalizedString
}

export type PortfolioRoomSceneProps = {
  currentSection: HeaderSectionId
  navigationTarget: { section: HeaderSectionId; nonce: number } | null
  onSectionChange: (section: HeaderSectionId) => void
}
