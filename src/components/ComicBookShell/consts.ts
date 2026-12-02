import type { HeaderSectionId } from 'components/HeaderSection'

export const PAGE_ORDER: HeaderSectionId[] = [
  'home',
  'experience',
  'projects',
  'contact',
]

export const PAGE_LABEL_KEYS: Record<HeaderSectionId, string> = {
  home: 'header.option1',
  experience: 'header.option2',
  projects: 'header.option4',
  contact: 'header.option5',
}

export const FLIP_DURATION_MS = 780
