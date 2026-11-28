import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import styled from 'styled-components'

import { Button } from 'components/Button'
import { Icon } from 'components/Icon'
import { useLanguageContext } from 'contexts/LanguageContext'
import { PROJECTS_ITEMS } from 'pages/ProjectsSection/consts'

const ScreenShell = styled.div`
  width: 900px;
  height: 520px;
  display: flex;
  flex-direction: column;
  border-radius: 12px;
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
    #090617;
  border: 1px solid rgba(183, 140, 255, 0.35);
  box-shadow: inset 0 0 28px rgba(123, 77, 255, 0.15);
  user-select: text;
`

const WindowChrome = styled.div`
  height: 42px;
  padding: 0 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  background: rgba(20, 14, 42, 0.96);
  border-bottom: 1px solid rgba(183, 140, 255, 0.22);
`

const ChromeLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`

const ChromeDots = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;

  span {
    width: 10px;
    height: 10px;
    border-radius: 50%;
  }
`

const ChromeActionButton = styled.button<{ $accent?: boolean }>`
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 11px;
  border-radius: 8px;
  font-family: ${({ theme }) => theme.FONTS.PRIMARY};
  font-size: 11px;
  font-weight: 600;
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
    transform: translateY(-1px);
  }
`

const AddressBar = styled.div`
  flex: 1;
  max-width: 440px;
  padding: 4px 14px;
  border-radius: 999px;
  background: rgba(123, 77, 255, 0.14);
  border: 1px solid rgba(183, 140, 255, 0.25);
  font-size: 11px;
  font-family: monospace;
  color: ${({ theme }) => theme.COLORS.LIGHTER_PRIMARY};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  text-align: center;
`

const IframeContainer = styled.div`
  position: relative;
  flex: 1;
  min-height: 0;
  width: 100%;
  background: #0d0a1c;
`

const EmbeddedIframe = styled.iframe`
  width: 100%;
  height: 100%;
  border: 0;
  background: #ffffff;
`

const ScreenBody = styled.div`
  flex: 1;
  display: grid;
  grid-template-columns: 1.08fr 0.92fr;
  gap: 20px;
  padding: 20px 24px;
  min-height: 0;
`

const LeftColumn = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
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
    transform: translateY(-1px);
  }
`

const ProjectHeading = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`

const ProjectName = styled.h2`
  font-size: 30px;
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
  font-size: 11px;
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

const RightPreview = styled.div<{ $image: string; $clickable: boolean }>`
  position: relative;
  cursor: ${({ $clickable }) => ($clickable ? 'pointer' : 'default')};
  border-radius: 14px;
  overflow: hidden;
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
  padding: 16px;
  transition:
    border-color 0.2s ease,
    transform 0.2s ease;

  &:hover {
    border-color: ${({ $clickable }) =>
      $clickable ? 'rgba(255, 122, 26, 0.7)' : 'rgba(183, 140, 255, 0.3)'};
  }
`

const PreviewCaption = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  strong {
    font-size: 16px;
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

export const MonitorProjectsPanel = () => {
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
    <ScreenShell>
      <WindowChrome>
        <ChromeLeft>
          <ChromeDots>
            <span style={{ background: '#ff5f56' }} />
            <span style={{ background: '#ffbd2e' }} />
            <span style={{ background: '#27c93f' }} />
          </ChromeDots>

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
            `https://pedrovidal.dev/projects/${project.name.toLowerCase().replace(/\s+/g, '-')}`}
        </AddressBar>

        {iframeUrl ? (
          <ChromeActionButton
            type='button'
            $accent
            onClick={() => window.open(iframeUrl, '_blank')}
          >
            {lang === 'pt' ? 'Abrir no navegador' : 'Open in browser'}
            <Icon name='FaUpRightFromSquare' color='GRAY_0' size={10} />
          </ChromeActionButton>
        ) : (
          <span
            style={{ fontSize: 11, color: '#9deef2', fontFamily: 'monospace' }}
          >
            LIVE PREVIEW
          </span>
        )}
      </WindowChrome>

      {iframeUrl ? (
        <IframeContainer className='embedded-scrollable'>
          <EmbeddedIframe
            src={iframeUrl}
            title={project.name}
            sandbox='allow-scripts allow-same-origin allow-forms allow-popups'
            referrerPolicy='no-referrer'
          />
        </IframeContainer>
      ) : (
        <>
          <ScreenBody>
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
                <ProjectName>{project.name}</ProjectName>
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
