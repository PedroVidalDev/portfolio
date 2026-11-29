import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from 'components/Button'
import { Icon } from 'components/Icon'
import { useLanguageContext } from 'contexts/LanguageContext'
import { PROJECTS_ITEMS } from 'pages/ProjectsSection/consts'

import {
  BACK_LABEL,
  CHROME_DOT_COLORS,
  OPEN_BROWSER_LABEL,
  OPEN_BROWSER_SHORT_LABEL,
} from './consts'
import { formatProjectAddress, getShiftedProjectIndex } from './helpers'
import {
  ActionRow,
  AddressBar,
  ChromeActionButton,
  ChromeDots,
  ChromeLeft,
  Controls,
  DotButton,
  DotsIndicator,
  EmbeddedIframe,
  IframeContainer,
  LeftColumn,
  LivePreviewTag,
  NavBtn,
  PreviewCaption,
  ProjectDesc,
  ProjectHeading,
  ProjectName,
  RightPreview,
  ScreenBody,
  ScreenShell,
  SectionBadge,
  TechChip,
  TechRow,
  TopMeta,
  WindowChrome,
} from './styles'
import type { MonitorProjectsPanelProps } from './types'

export const MonitorProjectsPanel = ({
  compact = false,
}: MonitorProjectsPanelProps) => {
  const { t } = useTranslation()
  const { currentLang } = useLanguageContext()
  const lang = (currentLang === 'en' ? 'en' : 'pt') as 'en' | 'pt'

  const [index, setIndex] = useState(0)
  const [iframeUrl, setIframeUrl] = useState<string | null>(null)
  const project = PROJECTS_ITEMS[index]

  const shift = (dir: number) => {
    setIframeUrl(null)
    setIndex((prev) => getShiftedProjectIndex(prev, dir, PROJECTS_ITEMS.length))
  }

  const openProjectPreview = (url: string) => {
    setIframeUrl(url)
  }

  return (
    <ScreenShell $compact={compact}>
      <WindowChrome>
        <ChromeLeft>
          {!compact && (
            <ChromeDots>
              {CHROME_DOT_COLORS.map((color) => (
                <span key={color} style={{ background: color }} />
              ))}
            </ChromeDots>
          )}

          {iframeUrl && (
            <ChromeActionButton
              type='button'
              onClick={() => setIframeUrl(null)}
            >
              <Icon name='FaArrowLeft' color='GRAY_0' size={10} />
              {BACK_LABEL[lang]}
            </ChromeActionButton>
          )}
        </ChromeLeft>

        <AddressBar>
          {iframeUrl ?? formatProjectAddress(project.name)}
        </AddressBar>

        {iframeUrl ? (
          <ChromeActionButton
            type='button'
            $accent
            onClick={() => window.open(iframeUrl, '_blank')}
          >
            {compact
              ? OPEN_BROWSER_SHORT_LABEL[lang]
              : OPEN_BROWSER_LABEL[lang]}
            <Icon name='FaUpRightFromSquare' color='GRAY_0' size={10} />
          </ChromeActionButton>
        ) : (
          !compact && <LivePreviewTag>LIVE PREVIEW</LivePreviewTag>
        )}
      </WindowChrome>

      {iframeUrl ? (
        <IframeContainer className='embedded-scrollable'>
          <EmbeddedIframe
            $compact={compact}
            src={iframeUrl}
            title={project.name}
            sandbox='allow-scripts allow-same-origin allow-forms allow-popups'
            referrerPolicy='no-referrer'
          />
        </IframeContainer>
      ) : (
        <>
          <ScreenBody $compact={compact} className='embedded-scrollable'>
            <LeftColumn>
              <TopMeta>
                <SectionBadge>
                  <strong>
                    {String(index + 1).padStart(2, '0')} /{' '}
                    {String(PROJECTS_ITEMS.length).padStart(2, '0')}
                  </strong>
                  <span>
                    {t('project.projectTitle.part1')}{' '}
                    {t('project.projectTitle.part2')}
                  </span>
                </SectionBadge>

                <Controls>
                  <NavBtn
                    type='button'
                    aria-label={t('project.prevProject')}
                    onClick={() => shift(-1)}
                  >
                    <Icon name='FaArrowLeft' color='ACCENT_WARM' size={14} />
                  </NavBtn>
                  <NavBtn
                    type='button'
                    aria-label={t('project.nextProject')}
                    onClick={() => shift(1)}
                  >
                    <Icon name='FaArrowRight' color='ACCENT_WARM' size={14} />
                  </NavBtn>
                </Controls>
              </TopMeta>

              <ProjectHeading>
                <TechRow>
                  {project.technologies.map((tech) => (
                    <TechChip key={tech}>{tech}</TechChip>
                  ))}
                </TechRow>
                <ProjectName $compact={compact}>{project.name}</ProjectName>
                <ProjectDesc>{project.description[lang]}</ProjectDesc>
              </ProjectHeading>

              <ActionRow>
                <Button
                  icon='FaGithub'
                  label={t('project.codeCta')}
                  type='secondary'
                  color='ACCENT_WARM'
                  onClick={() => window.open(project.link, '_blank')}
                />
                {project.deploy && (
                  <Button
                    icon='FaUpRightFromSquare'
                    label={t('project.projectCta')}
                    type='primary'
                    color='ACCENT_WARM'
                    onClick={() => openProjectPreview(project.deploy!)}
                  />
                )}
              </ActionRow>
            </LeftColumn>

            <RightPreview
              $image={project.image}
              $clickable={Boolean(project.deploy)}
              $compact={compact}
              onClick={() => {
                if (project.deploy) {
                  openProjectPreview(project.deploy)
                }
              }}
            >
              <PreviewCaption>
                <strong>{project.name}</strong>
                <span>{project.technologies.slice(0, 3).join(' • ')}</span>
              </PreviewCaption>
            </RightPreview>
          </ScreenBody>

          <DotsIndicator>
            {PROJECTS_ITEMS.map((item, idx) => (
              <DotButton
                key={item.name}
                type='button'
                aria-label={item.name}
                $active={idx === index}
                onClick={() => {
                  setIframeUrl(null)
                  setIndex(idx)
                }}
              />
            ))}
          </DotsIndicator>
        </>
      )}
    </ScreenShell>
  )
}
