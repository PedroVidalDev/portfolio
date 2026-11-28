import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import styled from 'styled-components'

import { Button } from 'components/Button'
import { Icon } from 'components/Icon'
import { useLanguageContext } from 'contexts/LanguageContext'
import { PROJECTS_ITEMS } from 'pages/ProjectsSection/consts'

const ScreenShell = styled.div<{ $compact?: boolean }>`
  width: ${({ $compact }) => ($compact ? '370px' : '900px')};
  height: ${({ $compact }) => ($compact ? '540px' : '520px')};
  display: flex;
  flex-direction: column;
  border-radius: ${({ $compact }) => ($compact ? '18px' : '12px')};
  overflow: hidden;
  color: ${({ theme }) => theme.COLORS.GRAY_0};
  background:
    radial-gradient(
      circle at 18% 12%,
      rgba(123, 77, 255, 0.28),
      transparent 44%
    ),
    radial-gradient(
      circle at 86% 85%,
      rgba(255, 122, 26, 0.16),
      transparent 40%
    ),
    rgba(9, 6, 23, 0.96);
  border: 1px solid rgba(183, 140, 255, 0.35);
  box-shadow: inset 0 0 28px rgba(123, 77, 255, 0.15);
  user-select: text;
`

const WindowChrome = styled.div`
  min-height: 42px;
  padding: 6px 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  background: rgba(20, 14, 42, 0.96);
  border-bottom: 1px solid rgba(183, 140, 255, 0.22);
`

const ChromeLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
`

const ChromeDots = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;

  span {
    width: 9px;
    height: 9px;
    border-radius: 50%;
  }
`

const ChromeActionButton = styled.button<{ $accent?: boolean }>`
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 8px;
  font-family: ${({ theme }) => theme.FONTS.PRIMARY};
  font-size: 11px;
  font-weight: 600;
  white-space: nowrap;
  color: ${({ $accent }) => ($accent ? '#ffffff' : '#e8dbff')};
  background: ${({ $accent }) =>
    $accent ? 'rgba(255, 122, 26, 0.85)' : 'rgba(123, 77, 255, 0.22)'};
  border: 1px solid
    ${({ $accent }) =>
      $accent ? 'rgba(255, 165, 92, 0.7)' : 'rgba(183, 140, 255, 0.38)'};
  transition: all 0.2s ease;

  &:hover {
    background: ${({ $accent }) =>
      $accent ? '#ff7a1a' : 'rgba(123, 77, 255, 0.42)'};
  }
`

const AddressBar = styled.div`
  flex: 1;
  min-width: 0;
  max-width: 440px;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(123, 77, 255, 0.14);
  border: 1px solid rgba(183, 140, 255, 0.25);
  font-size: 10.5px;
  font-family: monospace;
  color: ${({ theme }) => theme.COLORS.LIGHTER_PRIMARY};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  text-align: center;
`

// Render embedded desktop previews at true widescreen desktop resolution (~1600x850)
// scaled smoothly to fit the 900x478 monitor viewport, so sites never collapse into tablet/mobile layouts.
const DESKTOP_IFRAME_SCALE = 0.5625

const IframeContainer = styled.div`
  position: relative;
  flex: 1;
  min-height: 0;
  width: 100%;
  overflow: hidden;
  background: #0d0a1c;
  touch-action: pan-y;
`

const EmbeddedIframe = styled.iframe<{ $compact?: boolean }>`
  position: absolute;
  top: 0;
  left: 0;
  width: ${({ $compact }) =>
    $compact ? '100%' : `${100 / DESKTOP_IFRAME_SCALE}%`};
  height: ${({ $compact }) =>
    $compact ? '100%' : `${100 / DESKTOP_IFRAME_SCALE}%`};
  transform: ${({ $compact }) =>
    $compact ? 'none' : `scale(${DESKTOP_IFRAME_SCALE})`};
  transform-origin: 0 0;
  border: 0;
  background: #ffffff;
`

const ScreenBody = styled.div<{ $compact?: boolean }>`
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: ${({ $compact }) =>
    $compact ? '1fr' : '1.08fr 0.92fr'};
  gap: ${({ $compact }) => ($compact ? '14px' : '20px')};
  padding: ${({ $compact }) => ($compact ? '16px' : '20px 24px')};
  overflow-y: ${({ $compact }) => ($compact ? 'auto' : 'hidden')};
  overscroll-behavior: contain;
  touch-action: pan-y;
  -webkit-overflow-scrolling: touch;
`

const LeftColumn = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
`

const TopMeta = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

const SectionBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 600;
  color: ${({ theme }) => theme.COLORS.LIGHT_PRIMARY};

  strong {
    color: ${({ theme }) => theme.COLORS.ACCENT_WARM};
  }
`

const Controls = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`

const NavBtn = styled.button`
  cursor: pointer;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 122, 26, 0.12);
  border: 1px solid rgba(255, 122, 26, 0.45);
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 122, 26, 0.28);
  }
`

const ProjectHeading = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`

const ProjectName = styled.h2<{ $compact?: boolean }>`
  font-size: ${({ $compact }) => ($compact ? '24px' : '30px')};
  font-weight: 700;
  line-height: 1.1;
  color: ${({ theme }) => theme.COLORS.GRAY_0};
`

const ProjectDesc = styled.p`
  font-size: 13px;
  line-height: 1.55;
  color: ${({ theme }) => theme.COLORS.GRAY_300};
`

const TechRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`

const TechChip = styled.span`
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 10.5px;
  font-weight: 500;
  color: ${({ theme }) => theme.COLORS.LIGHTER_PRIMARY};
  background: rgba(123, 77, 255, 0.2);
  border: 1px solid rgba(183, 140, 255, 0.35);
`

const ActionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`

const RightPreview = styled.div<{
  $image: string
  $clickable: boolean
  $compact?: boolean
}>`
  position: relative;
  cursor: ${({ $clickable }) => ($clickable ? 'pointer' : 'default')};
  border-radius: 14px;
  overflow: hidden;
  min-height: ${({ $compact }) => ($compact ? '170px' : 'auto')};
  border: 1px solid rgba(183, 140, 255, 0.3);
  background:
    linear-gradient(
      180deg,
      rgba(10, 7, 24, 0.12) 0%,
      rgba(10, 7, 24, 0.88) 100%
    ),
    url(${({ $image }) => $image}) center/cover no-repeat;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 14px;
  transition: border-color 0.2s ease;

  &:hover {
    border-color: ${({ $clickable }) =>
      $clickable ? 'rgba(255, 122, 26, 0.7)' : 'rgba(183, 140, 255, 0.3)'};
  }
`

const PreviewCaption = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;

  strong {
    font-size: 15px;
    color: ${({ theme }) => theme.COLORS.GRAY_0};
  }

  span {
    font-size: 11px;
    color: ${({ theme }) => theme.COLORS.ACCENT_COOL_SOFT};
  }
`

const DotsIndicator = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 16px;
  background: rgba(12, 9, 28, 0.88);
  border-top: 1px solid rgba(255, 255, 255, 0.06);
`

const DotButton = styled.button<{ $active: boolean }>`
  cursor: pointer;
  border: 0;
  height: 7px;
  width: ${({ $active }) => ($active ? '28px' : '8px')};
  border-radius: 999px;
  background: ${({ $active, theme }) =>
    $active ? theme.COLORS.ACCENT_WARM : 'rgba(183, 140, 255, 0.32)'};
  transition: all 0.25s ease;
`

interface MonitorProjectsPanelProps {
  compact?: boolean
}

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
    setIndex(
      (prev) => (prev + dir + PROJECTS_ITEMS.length) % PROJECTS_ITEMS.length,
    )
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
              <span style={{ background: '#ff5f56' }} />
              <span style={{ background: '#ffbd2e' }} />
              <span style={{ background: '#27c93f' }} />
            </ChromeDots>
          )}

          {iframeUrl && (
            <ChromeActionButton
              type='button'
              onClick={() => setIframeUrl(null)}
            >
              <Icon name='FaArrowLeft' color='GRAY_0' size={10} />
              {lang === 'pt' ? 'Voltar' : 'Back'}
            </ChromeActionButton>
          )}
        </ChromeLeft>

        <AddressBar>
          {iframeUrl ??
            `pedrovidal.dev/projects/${project.name.toLowerCase().replace(/\s+/g, '-')}`}
        </AddressBar>

        {iframeUrl ? (
          <ChromeActionButton
            type='button'
            $accent
            onClick={() => window.open(iframeUrl, '_blank')}
          >
            {compact
              ? lang === 'pt'
                ? 'Navegador'
                : 'Browser'
              : lang === 'pt'
                ? 'Abrir no navegador'
                : 'Open in browser'}
            <Icon name='FaUpRightFromSquare' color='GRAY_0' size={10} />
          </ChromeActionButton>
        ) : (
          !compact && (
            <span
              style={{
                fontSize: 11,
                color: '#9deef2',
                fontFamily: 'monospace',
              }}
            >
              LIVE PREVIEW
            </span>
          )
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
