import { useLanguageContext } from 'contexts/LanguageContext'

import { EXPERIENCE_ITEMS } from './consts'

import {
  ExperienceDescriptionList,
  ExperienceItemDetails,
  ExperienceItemDetailsHeader,
  ExperienceItemDetailsLeft,
  ExperienceItemCompany,
  ExperienceItemDate,
  ExperienceItemTitle,
  ExperienceItemsContainer,
  ExperienceTag,
  ExperienceTags,
} from '../../styles'

export const Experience = () => {
  const { currentLang } = useLanguageContext()
  const lang = currentLang as 'en' | 'pt'

  return (
    <ExperienceItemsContainer>
      {EXPERIENCE_ITEMS.map((item, index) => (
        <ExperienceItemDetails key={index}>
          <ExperienceItemDetailsHeader>
            <ExperienceItemDetailsLeft>
              <ExperienceItemDate>{item.date[lang]}</ExperienceItemDate>
              <ExperienceItemTitle>{item.title[lang]}</ExperienceItemTitle>
              <ExperienceItemCompany>{item.company}</ExperienceItemCompany>
            </ExperienceItemDetailsLeft>
          </ExperienceItemDetailsHeader>

          {item.skills && (
            <ExperienceTags>
              {item.skills.map((skill) => (
                <ExperienceTag key={skill}>{skill}</ExperienceTag>
              ))}
            </ExperienceTags>
          )}

          {item.description && (
            <ExperienceDescriptionList>
              {item.description.map((skill, index) => (
                <li key={index}>{skill[lang]}</li>
              ))}
            </ExperienceDescriptionList>
          )}
        </ExperienceItemDetails>
      ))}
    </ExperienceItemsContainer>
  )
}
