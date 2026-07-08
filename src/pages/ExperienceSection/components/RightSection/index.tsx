import type { RightSectionProps } from './types'

import { Experience } from './components/Experience'
import { Education } from './components/Education'
import { Skills } from './components/Skills'

export const RightSection = (props: RightSectionProps) => {
  const { selectedExperienceItem } = props

  return (
    <>
      {selectedExperienceItem === 'experience' && <Experience />}
      {selectedExperienceItem === 'skills' && <Skills />}
      {selectedExperienceItem === 'education' && <Education />}
    </>
  )
}
