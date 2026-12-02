import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { ComicBurst, type ComicBurstVariant } from 'components/ComicBurst'
import { Icon } from 'components/Icon'
import { FloatingSpiderWeb, SpiderWebDecor } from 'components/SpiderWebDecor'
import { useLanguageContext } from 'contexts/LanguageContext'

import { PROJECTS_ITEMS } from './consts'
import {
  MissionSelectorRow,
  MissionTabButton,
  ProjectActionRow,
  ProjectBody,
  ProjectBurstAnchor,
  ProjectChapterTag,
  ProjectComicButton,
  ProjectComicTitle,
  ProjectControlButton,
  ProjectControls,
  ProjectCounter,
  ProjectDescriptionBubble,
  ProjectHeaderBar,
  ProjectInfo,
  ProjectMastheadLeft,
  ProjectMastheadStrip,
  ProjectMetaRow,
  ProjectPageBadge,
  ProjectPageSheet,
  ProjectsContainer,
  ProjectShowcase,
  ProjectSpiderAccent,
  ProjectStamp,
  ProjectTechBadge,
  ProjectTechWrapper,
  ProjectTitle,
  ProjectVisual,
  ProjectVisualContent,
  ProjectVisualFrame,
  ProjectVisualHalftone,
  ProjectVisualTechs,
  ProjectVisualTitle,
} from './styles'

const formatProjectIndex = (value: number) => String(value + 1).padStart(2, '0')

const PROJECT_BURSTS: Array<{ text: string; variant: ComicBurstVariant }> = [
  { text: 'SHIELD!', variant: 'cyan' },
  { text: 'POWER!', variant: 'yellow' },
  { text: 'DONE!', variant: 'red' },
]

export const ProjectsSection = () => {
  const { t } = useTranslation()
  const { currentLang } = useLanguageContext()

  const lang = currentLang as 'en' | 'pt'

  const [currentProjectIndex, setCurrentProjectIndex] = useState(0)

  const handleProjectShift = (direction: number) => {
    setCurrentProjectIndex(
      (prev) =>
        (prev + direction + PROJECTS_ITEMS.length) % PROJECTS_ITEMS.length,
    )
  }

  const displayedProject = PROJECTS_ITEMS[currentProjectIndex]
  const currentBurst =
    PROJECT_BURSTS[currentProjectIndex % PROJECT_BURSTS.length]

  return (
    <ProjectsContainer id='projects'>
      <SpiderWebDecor corner='top-left' size={145} opacity={0.24} />
      <SpiderWebDecor corner='top-right' size={135} opacity={0.2} />
      <SpiderWebDecor corner='bottom-left' size={130} opacity={0.18} />
      <SpiderWebDecor corner='bottom-right' size={140} opacity={0.22} />
      <FloatingSpiderWeb
        size={160}
        opacity={0.13}
        top='14%'
        right='28%'
        rotate={-10}
      />
      <FloatingSpiderWeb
        size={135}
        opacity={0.12}
        bottom='12%'
        left='2%'
        rotate={20}
      />
      <ProjectSpiderAccent variant='hanging' width={82} />

      <ProjectPageSheet>
        <ProjectMastheadStrip>
          <ProjectMastheadLeft>
            <ProjectPageBadge>{t('project.comic.pageBadge')}</ProjectPageBadge>
            <ProjectChapterTag>
              {t('project.comic.chapterTag')}
            </ProjectChapterTag>
          </ProjectMastheadLeft>

          <ProjectStamp>
            <span>{t('project.comic.stampTop')}</span>
            <strong>{t('project.comic.stampBottom')}</strong>
          </ProjectStamp>
        </ProjectMastheadStrip>

        <ProjectHeaderBar>
          <ProjectComicTitle>
            <span>{t('project.projectTitle.part1')}</span>{' '}
            {t('project.projectTitle.part2')}!
          </ProjectComicTitle>

          <MissionSelectorRow>
            {PROJECTS_ITEMS.map((item, idx) => (
              <MissionTabButton
                key={item.name}
                type='button'
                $active={idx === currentProjectIndex}
                onClick={() => setCurrentProjectIndex(idx)}
              >
                <span>#{formatProjectIndex(idx)}</span>
                <strong>{item.name}</strong>
              </MissionTabButton>
            ))}
          </MissionSelectorRow>
        </ProjectHeaderBar>

        <ProjectShowcase key={displayedProject.name}>
          <ProjectBody>
            <ProjectMetaRow>
              <ProjectCounter>
                <strong>
                  {t('project.comic.missionPrefix')}{' '}
                  {formatProjectIndex(currentProjectIndex)} /{' '}
                  {String(PROJECTS_ITEMS.length).padStart(2, '0')}
                </strong>
              </ProjectCounter>

              <ProjectControls>
                <ProjectControlButton
                  type='button'
                  aria-label={t('project.prevProject')}
                  onClick={() => handleProjectShift(-1)}
                >
                  <Icon name='FaArrowLeft' color='COMIC_INK' size={16} />
                </ProjectControlButton>
                <ProjectControlButton
                  type='button'
                  aria-label={t('project.nextProject')}
                  onClick={() => handleProjectShift(1)}
                >
                  <Icon name='FaArrowRight' color='COMIC_INK' size={16} />
                </ProjectControlButton>
              </ProjectControls>
            </ProjectMetaRow>

            <ProjectInfo>
              <ProjectTitle>{displayedProject.name}</ProjectTitle>

              <ProjectTechWrapper>
                {displayedProject.technologies.map((tech, idx) => (
                  <ProjectTechBadge key={tech} $alt={idx % 2 === 1}>
                    {tech}
                  </ProjectTechBadge>
                ))}
              </ProjectTechWrapper>

              <ProjectDescriptionBubble>
                {displayedProject.description[lang]}
              </ProjectDescriptionBubble>
            </ProjectInfo>

            <ProjectActionRow>
              <ProjectComicButton
                type='button'
                $variant='secondary'
                onClick={() => window.open(displayedProject.link, '_blank')}
              >
                <Icon name='FaGithub' color='COMIC_INK' size={18} />
                <span>{t('project.codeCta')}</span>
              </ProjectComicButton>

              {displayedProject.deploy && (
                <ProjectComicButton
                  type='button'
                  $variant='primary'
                  onClick={() => window.open(displayedProject.deploy, '_blank')}
                >
                  <Icon name='FaUpRightFromSquare' color='GRAY_0' size={16} />
                  <span>{t('project.projectCta')}</span>
                </ProjectComicButton>
              )}
            </ProjectActionRow>
          </ProjectBody>

          <ProjectVisualFrame>
            <ProjectVisual
              $image={displayedProject.image}
              $clickable={Boolean(displayedProject.deploy)}
              onClick={() => {
                if (displayedProject.deploy) {
                  window.open(displayedProject.deploy, '_blank')
                }
              }}
            >
              <ProjectVisualHalftone />
              <ProjectVisualContent>
                <ProjectVisualTitle>{displayedProject.name}</ProjectVisualTitle>
                <ProjectVisualTechs>
                  {displayedProject.technologies.slice(0, 3).join(' • ')}
                </ProjectVisualTechs>
              </ProjectVisualContent>
            </ProjectVisual>

            <ProjectBurstAnchor>
              <ComicBurst
                text={currentBurst.text}
                variant={currentBurst.variant}
                rotation={11}
                size='md'
                onClick={() => handleProjectShift(1)}
              />
            </ProjectBurstAnchor>
          </ProjectVisualFrame>
        </ProjectShowcase>
      </ProjectPageSheet>
    </ProjectsContainer>
  )
}
