import { useTranslation } from 'react-i18next'

import File from 'assets/docs/Pedro Vidal.pdf'
import { Icon } from 'components/Icon'
import { SOCIALS } from 'constants/socials'

import { GitOverview } from './components/GitOverview'
import { ImageContainer } from './components/ImageContainer'

import {
  ActionsRow,
  ApresentationText,
  ApprovedStamp,
  CaptionBar,
  ComicCtaButton,
  ComicMastheadStrip,
  ComicPageGrid,
  ComicPageSheet,
  GreetingTag,
  HeroLead,
  HeroName,
  HeroTitleBlock,
  HomeSectionContainer,
  IssueBadge,
  MastheadLeft,
  OriginLabel,
  RoleBadge,
  SeriesTitle,
  SocialComicButton,
  SocialsRow,
  SpeechBubble,
  StoryPanel,
} from './styles'

const SOCIAL_COLORS = ['yellow', 'cyan', 'purple'] as const

export const HomeSection = () => {
  const { t } = useTranslation()

  return (
    <HomeSectionContainer id='home'>
      <ComicPageSheet>
        <ComicMastheadStrip>
          <MastheadLeft>
            <IssueBadge>{t('home.comic.issueNumber')}</IssueBadge>
            <SeriesTitle>{t('home.comic.seriesTag')}</SeriesTitle>
          </MastheadLeft>

          <ApprovedStamp>
            <span>{t('home.comic.approvedTop')}</span>
            <strong>{t('home.comic.approvedBottom')}</strong>
          </ApprovedStamp>
        </ComicMastheadStrip>

        <ComicPageGrid>
          <StoryPanel>
            <CaptionBar>
              <OriginLabel>{t('home.comic.originTag')}</OriginLabel>
              <RoleBadge>{t('home.currentJob')}</RoleBadge>
            </CaptionBar>

            <HeroTitleBlock>
              <HeroLead>
                <GreetingTag>{t('home.welcomeTitle.part1').trim()}</GreetingTag>
                <span>{t('home.welcomeTitle.part2').trim()}</span>
              </HeroLead>
              <HeroName>{t('home.welcomeTitle.part3').trim()}!</HeroName>
            </HeroTitleBlock>

            <SpeechBubble>
              <ApresentationText>{t('home.welcomeText')}</ApresentationText>
            </SpeechBubble>

            <ActionsRow>
              <ComicCtaButton
                type='button'
                onClick={() => window.open(File, '_blank')}
              >
                <Icon name='FaFile' color='GRAY_0' size={18} />
                <span>{t('home.comic.downloadCv')}</span>
              </ComicCtaButton>

              <SocialsRow>
                {SOCIALS.map((social, index) => (
                  <SocialComicButton
                    key={social.id}
                    type='button'
                    $tone={SOCIAL_COLORS[index % SOCIAL_COLORS.length]}
                    aria-label={social.id}
                    onClick={() => window.open(social.url, '_blank')}
                  >
                    <Icon name={social.iconName} color='COMIC_INK' size={20} />
                  </SocialComicButton>
                ))}
              </SocialsRow>
            </ActionsRow>

            <GitOverview />
          </StoryPanel>

          <ImageContainer />
        </ComicPageGrid>
      </ComicPageSheet>
    </HomeSectionContainer>
  )
}
