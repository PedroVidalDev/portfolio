import type { ExperienceSectionValue } from '../../consts'
import type { LocalizedString } from 'types/LocalizedString'

export type RightSectionProps = {
  selectedExperienceItem: ExperienceSectionValue
}

export type ExperienceItem = {
  date: LocalizedString
  title: LocalizedString
  company: string
  skills?: string[]
  description?: LocalizedString[]
  link?: string
}
