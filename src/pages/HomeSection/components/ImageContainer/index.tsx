import { SOCIALS } from 'constants/socials'

import Profile from 'assets/profile.png'

import { Icon } from 'components/Icon'

import {
  Social,
  ImageContainer as ImageContainerStyled,
  ButtonsContainer,
  ImageContainerScrap,
} from './styles'

const SOCIAL_TONES = ['PRIMARY', 'ACCENT_COOL', 'ACCENT_WARM'] as const

export const ImageContainer = () => {
  return (
    <ImageContainerScrap>
      <ImageContainerStyled $backgroundImage={Profile} />
      <ButtonsContainer>
        {SOCIALS.map((social, index) => (
          <Social
            key={social.url}
            $tone={SOCIAL_TONES[index % SOCIAL_TONES.length]}
            onClick={() => window.open(social.url, '_blank')}
          >
            <Icon
              name={social.iconName}
              color={SOCIAL_TONES[index % SOCIAL_TONES.length]}
              size={24}
            />
          </Social>
        ))}
      </ButtonsContainer>
    </ImageContainerScrap>
  )
}
