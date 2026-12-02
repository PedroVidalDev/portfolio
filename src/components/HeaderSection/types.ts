import type { HEADER_ITEMS } from './consts'

export type HeaderSectionId = (typeof HEADER_ITEMS)[number]['id']
export type HeaderItemTone = (typeof HEADER_ITEMS)[number]['tone']

export interface HeaderSectionProps {
  currentSection: HeaderSectionId
  onNavigate: (sectionId: HeaderSectionId) => void
}
