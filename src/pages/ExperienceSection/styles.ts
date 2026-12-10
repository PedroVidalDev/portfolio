import styled, { css } from 'styled-components'
import { SpiderSticker } from 'components/SpiderSticker'
import type { AppTheme } from 'themes'

type TabTone = 'yellow' | 'cyan' | 'purple'

const getTabColors = (theme: AppTheme, tone: TabTone) => {
  switch (tone) {
    case 'yellow':
      return {
        bg: theme.COLORS.COMIC_YELLOW,
        text: theme.COLORS.COMIC_ON_LIGHT,
      }
    case 'cyan':
      return {
        bg: theme.COLORS.COMIC_CYAN,
        text: theme.COLORS.COMIC_ON_LIGHT,
      }
    case 'purple':
      return {
        bg:
          theme.MODE === 'dark'
            ? theme.COLORS.COMIC_RED
            : theme.COLORS.COMIC_PURPLE,
        text: theme.COLORS.COMIC_ON_DARK,
      }
  }
}

export const ExperienceContainer = styled.section`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;

  width: 100%;
  height: 100%;

  padding: 14px clamp(16px, 4vw, 56px);

  background-color: ${({ theme }) => theme.COLORS.COMIC_PAPER};
  background-image:
    radial-gradient(
      ${({ theme }) => theme.COLORS.COMIC_HALFTONE} 1.25px,
      transparent 1.25px
    ),
    repeating-conic-gradient(
      from 12deg at 18% 22%,
      ${({ theme }) => theme.COLORS.COMIC_RAY_EXPERIENCE} 0deg 10deg,
      transparent 10deg 22deg
    );
  background-size:
    14px 14px,
    100% 100%;

  @media (max-width: 1024px) {
    height: auto;
    min-height: 100%;
    padding: 16px 14px 28px;
  }
`

export const ExperienceSpiderAccent = styled(SpiderSticker)`
  top: 52px;
  right: 12px;

  @media (max-width: 1380px) {
    top: 8px;
    right: 8px;
    width: 84px;
  }

  @media (max-width: 640px) {
    top: 6px;
    right: 4px;
    width: 66px;
  }
`

export const ExperiencePageSheet = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 12px;

  width: 100%;
  height: 100%;
  min-height: 0;
  max-width: 1240px;

  @media (max-width: 1024px) {
    height: auto;
  }
`

export const ExperienceMastheadStrip = styled.div`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;

  padding: 7px 14px;

  background: ${({ theme }) => theme.COLORS.COMIC_PANEL};
  border: 4px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 5px 5px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};

  @media (max-width: 640px) {
    padding: 7px 10px;
  }
`

export const ExperienceMastheadLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
`

export const ExperiencePageBadge = styled.span`
  padding: 4px 12px;

  background: ${({ theme }) => theme.COLORS.COMIC_CYAN};
  color: ${({ theme }) => theme.COLORS.COMIC_ON_LIGHT};

  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: 20px;
  letter-spacing: 0.08em;
  line-height: 1;
  text-transform: uppercase;

  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 3px 3px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  transform: rotate(-2deg);
`

export const ExperienceChapterTag = styled.span`
  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: clamp(19px, 2vw, 25px);
  letter-spacing: 0.08em;
  line-height: 1;
  color: ${({ theme }) => theme.COLORS.COMIC_INK};
  text-transform: uppercase;
`

export const ExperienceStamp = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  padding: 4px 10px;

  background: ${({ theme }) => theme.COLORS.COMIC_PAPER_ALT};
  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 3px 3px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  transform: rotate(1.5deg);

  @media (max-width: 640px) {
    display: none;
  }

  span {
    font-family: ${({ theme }) => theme.FONTS.COMIC_BODY};
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.1em;
    color: ${({ theme }) => theme.COLORS.COMIC_INK};
    text-transform: uppercase;
  }

  strong {
    font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
    font-size: 16px;
    letter-spacing: 0.08em;
    line-height: 1;
    color: ${({ theme }) => theme.COLORS.COMIC_CYAN};
    text-transform: uppercase;
  }
`

export const ExperienceHero = styled.div`
  flex-shrink: 0;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  flex-wrap: wrap;

  padding: 12px 18px;

  background: ${({ theme }) => theme.COLORS.COMIC_PANEL};
  background-image: radial-gradient(
    ${({ theme }) => theme.COLORS.COMIC_HALFTONE} 1px,
    transparent 1px
  );
  background-size: 9px 9px;

  border: 4px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 6px 6px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
`

export const ExperienceHeroCopy = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
  min-width: 240px;
`

export const ExperienceComicTitle = styled.h1`
  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: clamp(34px, 3.8vw, 50px);
  letter-spacing: 0.04em;
  line-height: 0.94;
  text-transform: uppercase;

  ${({ theme }) =>
    theme.MODE === 'dark'
      ? css`
          color: ${theme.COLORS.COMIC_INK};
          -webkit-text-stroke: 1.5px ${theme.COLORS.COMIC_ON_LIGHT};
          text-shadow:
            3px 3px 0 ${theme.COLORS.COMIC_RED},
            6px 6px 0 ${theme.COLORS.COMIC_ON_LIGHT};

          span {
            color: ${theme.COLORS.COMIC_CYAN};
            -webkit-text-stroke: 0;
            text-shadow: 3px 3px 0 ${theme.COLORS.COMIC_ON_LIGHT};
          }
        `
      : css`
          color: ${theme.COLORS.COMIC_PURPLE};
          -webkit-text-stroke: 2px ${theme.COLORS.COMIC_BORDER};
          text-shadow:
            3px 3px 0 ${theme.COLORS.COMIC_YELLOW},
            6px 6px 0 ${theme.COLORS.COMIC_SHADOW};

          span {
            color: ${theme.COLORS.COMIC_INK};
            -webkit-text-stroke: 0;
            text-shadow: 3px 3px 0 ${theme.COLORS.COMIC_CYAN};
          }
        `}
`

export const ExperienceIntroBubble = styled.p`
  max-width: 660px;
  padding: 8px 12px;

  background: ${({ theme }) => theme.COLORS.COMIC_PAPER};
  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  border-radius: 12px;
  box-shadow: 3px 3px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};

  font-family: ${({ theme }) => theme.FONTS.COMIC_BODY};
  font-size: 13px;
  font-weight: 700;
  line-height: 1.4;
  color: ${({ theme }) => theme.COLORS.COMIC_INK};
`

export const ExperienceActions = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-shrink: 0;
`

export const ExperienceResumeButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  padding: 12px 22px;

  background: ${({ theme }) => theme.COLORS.COMIC_RED};
  color: ${({ theme }) => theme.COLORS.COMIC_ON_DARK};

  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: 22px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  line-height: 1;

  border: 4px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 5px 5px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  cursor: pointer;

  transition:
    transform 0.14s ease,
    box-shadow 0.14s ease,
    background-color 0.14s ease,
    color 0.14s ease;

  &:hover {
    background: ${({ theme }) =>
      theme.MODE === 'dark'
        ? theme.COLORS.COMIC_CYAN
        : theme.COLORS.COMIC_PURPLE};
    color: ${({ theme }) =>
      theme.MODE === 'dark'
        ? theme.COLORS.COMIC_ON_LIGHT
        : theme.COLORS.COMIC_ON_DARK};
    transform: translate(-2px, -2px) rotate(-1deg);
    box-shadow: 7px 7px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};

    svg {
      color: ${({ theme }) =>
        theme.MODE === 'dark'
          ? theme.COLORS.COMIC_ON_LIGHT
          : theme.COLORS.COMIC_ON_DARK} !important;
    }
  }

  &:active {
    transform: translate(2px, 2px);
    box-shadow: 2px 2px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  }
`

export const ExperienceBurstAnchor = styled.div`
  margin-right: -6px;

  @media (max-width: 640px) {
    display: none;
  }
`

export const ExperienceNavigationGrid = styled.div`
  flex-shrink: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 10px;
  }
`

export const ExperienceNavigationTitle = styled.h2<{
  $selected: boolean
  $tone: TabTone
}>`
  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: 28px;
  letter-spacing: 0.05em;
  line-height: 1;
  text-transform: uppercase;
  color: ${({ theme, $selected, $tone }) =>
    $selected ? getTabColors(theme, $tone).text : theme.COLORS.COMIC_INK};
  text-shadow: ${({ theme, $selected, $tone }) =>
    $selected && $tone === 'purple'
      ? `2px 2px 0 ${theme.COLORS.COMIC_ON_LIGHT}`
      : 'none'};
`

export const ExperienceNavigationDescription = styled.p<{
  $selected: boolean
  $tone: TabTone
}>`
  font-family: ${({ theme }) => theme.FONTS.COMIC_BODY};
  font-size: 13px;
  font-weight: 700;
  line-height: 1.4;
  color: ${({ theme, $selected, $tone }) =>
    $selected ? getTabColors(theme, $tone).text : theme.COLORS.COMIC_INK};
  opacity: ${({ $selected }) => ($selected ? 1 : 0.85)};
`

export const ExperienceNavigationCard = styled.button<{
  $selected: boolean
  $tone: TabTone
}>`
  display: flex;
  flex-direction: column;
  gap: 8px;
  text-align: left;
  cursor: pointer;

  padding: 11px 14px;

  ${({ theme, $selected, $tone }) => {
    const tabColor = getTabColors(theme, $tone)
    return css`
      background-color: ${$selected ? tabColor.bg : theme.COLORS.COMIC_PANEL};
      background-image: radial-gradient(
        ${$selected
            ? theme.COLORS.COMIC_HALFTONE_STRONG
            : theme.COLORS.COMIC_HALFTONE}
          1px,
        transparent 1px
      );
      background-size: 9px 9px;

      border: 4px solid ${theme.COLORS.COMIC_BORDER};
      box-shadow: ${$selected
        ? `7px 7px 0 ${theme.COLORS.COMIC_SHADOW}`
        : `4px 4px 0 ${theme.COLORS.COMIC_SHADOW}`};

      transform: ${$selected
        ? 'translate(-2px, -3px) rotate(-0.6deg)'
        : 'none'};

      &:hover {
        background-color: ${tabColor.bg};
        transform: translate(-2px, -3px) rotate(-0.6deg);
        box-shadow: 7px 7px 0 ${theme.COLORS.COMIC_SHADOW};

        ${ExperienceNavigationTitle}, ${ExperienceNavigationDescription} {
          color: ${tabColor.text};
          opacity: 1;
        }
      }

      &:active {
        transform: translate(2px, 2px);
        box-shadow: 2px 2px 0 ${theme.COLORS.COMIC_SHADOW};
      }
    `
  }}

  transition:
    transform 0.14s ease,
    box-shadow 0.14s ease,
    background-color 0.14s ease;
`

export const ExperienceNavigationTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`

export const ExperienceNavigationMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`

export const ExperienceNavigationIndex = styled.span<{ $selected: boolean }>`
  padding: 2px 8px;

  background: ${({ theme, $selected }) =>
    $selected ? theme.COLORS.COMIC_BADGE_BG : theme.COLORS.COMIC_YELLOW};
  color: ${({ theme, $selected }) =>
    $selected ? theme.COLORS.COMIC_BADGE_TEXT : theme.COLORS.COMIC_ON_LIGHT};

  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: 18px;
  letter-spacing: 0.08em;
  line-height: 1.1;

  border: 2.5px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
`

export const ExperienceNavigationIcon = styled.div<{ $selected: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: 38px;
  height: 38px;

  background: ${({ theme, $selected }) =>
    $selected ? theme.COLORS.COMIC_BADGE_BG : theme.COLORS.COMIC_PAPER};
  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 2px 2px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
`

export const ExperienceNavigationArrow = styled.div<{ $selected: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: 30px;
  height: 30px;

  background: ${({ theme }) => theme.COLORS.COMIC_PANEL};
  border: 2.5px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};

  transform: ${({ $selected }) => ($selected ? 'rotate(90deg)' : 'none')};
  transition: transform 0.16s ease;
`

export const ExperienceNavigationContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`

export const ExperienceContentPanel = styled.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;

  padding: 16px 18px;

  background: ${({ theme }) => theme.COLORS.COMIC_PANEL};
  border: 4px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 8px 8px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  overflow: hidden;

  @media (max-width: 1024px) {
    flex: none;
    overflow: visible;
  }
`

export const ExperienceScrollBody = styled.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 2px 6px 6px 2px;

  @media (max-width: 1024px) {
    overflow: visible;
    padding: 0;
  }
`

export const ExperienceContentHeader = styled.div`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;

  padding: 9px 14px;

  background: ${({ theme }) => theme.COLORS.COMIC_YELLOW};
  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 4px 4px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
`

export const ExperiencePanelEyebrow = styled.span`
  display: inline-block;
  margin-bottom: 4px;
  padding: 2px 8px;

  background: ${({ theme }) => theme.COLORS.COMIC_BADGE_BG};
  color: ${({ theme }) => theme.COLORS.COMIC_BADGE_TEXT};

  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: 14px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`

export const ExperiencePanelTitle = styled.h3`
  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: clamp(28px, 3vw, 38px);
  letter-spacing: 0.05em;
  line-height: 1;
  text-transform: uppercase;
  color: ${({ theme }) => theme.COLORS.COMIC_ON_LIGHT};
`

export const ExperiencePanelDescription = styled.p`
  max-width: 520px;

  font-family: ${({ theme }) => theme.FONTS.COMIC_BODY};
  font-size: 14px;
  font-weight: 700;
  line-height: 1.45;
  color: ${({ theme }) => theme.COLORS.COMIC_ON_LIGHT};
`
