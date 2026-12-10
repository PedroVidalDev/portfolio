import { useLanguageContext } from 'contexts/LanguageContext'

import { EDUCATION_ITEMS } from './consts'

import {
  ExperienceCardAction,
  ExperienceItemDetails,
  ExperienceItemDetailsHeader,
  ExperienceItemDetailsLeft,
  ExperienceItemCompany,
  ExperienceItemDate,
  ExperienceItemTitle,
  ExperienceItemsContainer,
} from '../../styles'
import { Icon } from 'components/Icon'

export const Education = () => {
  const { currentLang } = useLanguageContext()
  const lang = currentLang as 'en' | 'pt'

  return (
    <ExperienceItemsContainer>
      {EDUCATION_ITEMS.map((item, index) => (
        <ExperienceItemDetails key={index}>
          <ExperienceItemDetailsHeader>
            <ExperienceItemDetailsLeft>
              <ExperienceItemDate>{item.date[lang]}</ExperienceItemDate>
              <ExperienceItemTitle>{item.title[lang]}</ExperienceItemTitle>
              <ExperienceItemCompany>{item.company}</ExperienceItemCompany>
            </ExperienceItemDetailsLeft>

            {item.link && (
              <ExperienceCardAction
                type='button'
                aria-label={
                  lang === 'pt' ? 'Abrir certificado' : 'Open certificate'
                }
                onClick={() => window.open(item.link, '_blank')}
              >
                <Icon
                  name='FaUpRightFromSquare'
                  color='COMIC_ON_LIGHT'
                  size={17}
                />
              </ExperienceCardAction>
            )}
          </ExperienceItemDetailsHeader>
        </ExperienceItemDetails>
      ))}
    </ExperienceItemsContainer>
  )
}
