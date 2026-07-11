import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from 'components/Button'
import { Icon } from 'components/Icon'
import {
  TechBadge,
  TechBadgeWrapper,
} from 'components/TechBadgeComponents/styles'
import { Title } from 'components/Title/styles'
import { useLanguageContext } from 'contexts/LanguageContext'

import { PROJECTS_ITEMS } from './consts'
import {
  ProjectActionRow,
  ProjectBody,
  ProjectControlButton,
  ProjectControls,
  ProjectCounter,
  ProjectDescription,
  ProjectsDeck,
  ProjectsHeader,
  ProjectsContainer,
  ProjectInfo,
  ProjectMetaRow,
  ProjectShowcase,
  ProjectTitle,
  type ProjectTransitionStage,
  ProjectVisual,
  ProjectVisualContent,
  ProjectVisualTechs,
  ProjectVisualTitle,
} from './styles'

const AUTO_ADVANCE_DELAY_MS = 5000
const PROJECT_TRANSITION_MS = 260

const formatProjectIndex = (value: number) => String(value + 1).padStart(2, '0')

export const ProjectsSection = () => {
  const { t } = useTranslation()
  const { currentLang } = useLanguageContext()

  const lang = currentLang as 'en' | 'pt'

  const [currentProjectIndex, setCurrentProjectIndex] = useState(0)
  const [displayedProjectIndex, setDisplayedProjectIndex] = useState(0)
  const [transitionStage, setTransitionStage] =
    useState<ProjectTransitionStage>('entered')

  const exitTimerRef = useRef<number | null>(null)
  const enterTimerRef = useRef<number | null>(null)

  const clearTransitionTimers = () => {
    if (exitTimerRef.current) {
      window.clearTimeout(exitTimerRef.current)
      exitTimerRef.current = null
    }

    if (enterTimerRef.current) {
      window.clearTimeout(enterTimerRef.current)
      enterTimerRef.current = null
    }
  }

  const startProjectTransition = useEffectEvent((nextIndex: number) => {
    if (
      nextIndex === displayedProjectIndex &&
      transitionStage === 'entered' &&
      nextIndex === currentProjectIndex
    ) {
      return
    }

    setCurrentProjectIndex(nextIndex)
    clearTransitionTimers()
    setTransitionStage('exiting')

    exitTimerRef.current = window.setTimeout(() => {
      setDisplayedProjectIndex(nextIndex)
      setTransitionStage('entering')

      enterTimerRef.current = window.setTimeout(() => {
        setTransitionStage('entered')
        enterTimerRef.current = null
      }, PROJECT_TRANSITION_MS)

      exitTimerRef.current = null
    }, PROJECT_TRANSITION_MS)
  })

  useEffect(() => {
    return () => {
      clearTransitionTimers()
    }
  }, [])

  useEffect(() => {
    const autoAdvanceTimer = window.setTimeout(() => {
      const nextIndex = (currentProjectIndex + 1) % PROJECTS_ITEMS.length
      startProjectTransition(nextIndex)
    }, AUTO_ADVANCE_DELAY_MS)

    return () => {
      window.clearTimeout(autoAdvanceTimer)
    }
  }, [currentProjectIndex])

  const handleProjectShift = (direction: number) => {
    const nextIndex =
      (currentProjectIndex + direction + PROJECTS_ITEMS.length) %
      PROJECTS_ITEMS.length

    startProjectTransition(nextIndex)
  }

  const displayedProject = PROJECTS_ITEMS[displayedProjectIndex]

  return (
    <ProjectsContainer id='projects'>
      <ProjectsHeader>
        <Title style={{ textAlign: 'center' }}>
          <span> {t('project.projectTitle.part1')} </span>
          {t('project.projectTitle.part2')}
        </Title>
      </ProjectsHeader>

      <ProjectsDeck>
        <ProjectShowcase>
          <ProjectBody $transitionStage={transitionStage}>
            <ProjectMetaRow>
              <ProjectCounter>
                <strong>
                  {formatProjectIndex(displayedProjectIndex)} /{' '}
                  {String(PROJECTS_ITEMS.length).padStart(2, '0')}
                </strong>
                <span>{displayedProject.name}</span>
              </ProjectCounter>

              <ProjectControls>
                <ProjectControlButton
                  type='button'
                  aria-label={t('project.prevProject')}
                  onClick={() => handleProjectShift(-1)}
                >
                  <Icon name='FaArrowLeft' color='ACCENT_WARM' size={16} />
                </ProjectControlButton>
                <ProjectControlButton
                  type='button'
                  aria-label={t('project.nextProject')}
                  onClick={() => handleProjectShift(1)}
                >
                  <Icon name='FaArrowRight' color='ACCENT_WARM' size={16} />
                </ProjectControlButton>
              </ProjectControls>
            </ProjectMetaRow>

            <ProjectInfo>
              <TechBadgeWrapper>
                {displayedProject.technologies.map((tech) => (
                  <TechBadge key={tech}>{tech}</TechBadge>
                ))}
              </TechBadgeWrapper>

              <ProjectTitle>{displayedProject.name}</ProjectTitle>
              <ProjectDescription>
                {displayedProject.description[lang]}
              </ProjectDescription>
            </ProjectInfo>

            <ProjectActionRow>
              <Button
                icon='FaGithub'
                label={t('project.codeCta')}
                type='secondary'
                color='ACCENT_WARM'
                onClick={() => window.open(displayedProject.link, '_blank')}
              />
              {displayedProject.deploy && (
                <Button
                  icon='FaUpRightFromSquare'
                  label={t('project.projectCta')}
                  type='primary'
                  color='ACCENT_WARM'
                  onClick={() => window.open(displayedProject.deploy, '_blank')}
                />
              )}
            </ProjectActionRow>
          </ProjectBody>

          <ProjectVisual
            $image={displayedProject.image}
            $transitionStage={transitionStage}
          >
            <ProjectVisualContent>
              <ProjectVisualTitle>{displayedProject.name}</ProjectVisualTitle>
              <ProjectVisualTechs>
                {displayedProject.technologies.slice(0, 3).join(' • ')}
              </ProjectVisualTechs>
            </ProjectVisualContent>
          </ProjectVisual>
        </ProjectShowcase>
      </ProjectsDeck>
    </ProjectsContainer>
  )
}
