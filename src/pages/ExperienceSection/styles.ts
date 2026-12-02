import styled, { css } from 'styled-components'
import { SpiderSticker } from 'components/SpiderSticker'

type TabTone = 'yellow' | 'cyan' | 'purple'

const TAB_COLORS: Record<TabTone, { bg: string; text: string }> = {
  yellow: { bg: '#ffd43b', text: '#111111' },
  cyan: { bg: '#00c2ff', text: '#111111' },
  purple: { bg: '#7b4dff', text: '#ffffff' },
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
    radial-gradient(rgba(17, 17, 17, 0.09) 1.25px, transparent 1.25px),
    repeating-conic-gradient(
      from 12deg at 18% 22%,
      rgba(0, 194, 255, 0.14) 0deg 10deg,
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
  border: 4px solid ${({ theme }) => theme.COLORS.COMIC_INK};
  box-shadow: 5px 5px 0 ${({ theme }) => theme.COLORS.COMIC_INK};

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
  color: ${({ theme }) => theme.COLORS.COMIC_INK};

  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: 20px;
  letter-spacing: 0.08em;
  line-height: 1;
  text-transform: uppercase;

  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_INK};
  box-shadow: 3px 3px 0 ${({ theme }) => theme.COLORS.COMIC_INK};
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
  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_INK};
  box-shadow: 3px 3px 0 ${({ theme }) => theme.COLORS.COMIC_INK};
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
    color: ${({ theme }) => theme.COLORS.COMIC_RED};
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
    rgba(17, 17, 17, 0.06) 1px,
    transparent 1px
  );
  background-size: 9px 9px;

  border: 4px solid ${({ theme }) => theme.COLORS.COMIC_INK};
  box-shadow: 6px 6px 0 ${({ theme }) => theme.COLORS.COMIC_INK};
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

  color: ${({ theme }) => theme.COLORS.COMIC_PURPLE};
  -webkit-text-stroke: 2px ${({ theme }) => theme.COLORS.COMIC_INK};
  text-shadow:
    3px 3px 0 ${({ theme }) => theme.COLORS.COMIC_YELLOW},
    6px 6px 0 ${({ theme }) => theme.COLORS.COMIC_INK};

  span {
    color: ${({ theme }) => theme.COLORS.COMIC_INK};
    -webkit-text-stroke: 0;
    text-shadow: 3px 3px 0 ${({ theme }) => theme.COLORS.COMIC_CYAN};
  }
`

export const ExperienceIntroBubble = styled.p`
  max-width: 660px;
  padding: 8px 12px;

  background: ${({ theme }) => theme.COLORS.COMIC_PAPER};
  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_INK};
  border-radius: 12px;
  box-shadow: 3px 3px 0 ${({ theme }) => theme.COLORS.COMIC_INK};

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
  color: ${({ theme }) => theme.COLORS.GRAY_0};

  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: 22px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  line-height: 1;

  border: 4px solid ${({ theme }) => theme.COLORS.COMIC_INK};
  box-shadow: 5px 5px 0 ${({ theme }) => theme.COLORS.COMIC_INK};
  cursor: pointer;

  transition:
    transform 0.14s ease,
    box-shadow 0.14s ease,
    background-color 0.14s ease;

  &:hover {
    background: ${({ theme }) => theme.COLORS.COMIC_PURPLE};
    transform: translate(-2px, -2px) rotate(-1deg);
    box-shadow: 7px 7px 0 ${({ theme }) => theme.COLORS.COMIC_INK};
  }

  &:active {
    transform: translate(2px, 2px);
    box-shadow: 2px 2px 0 ${({ theme }) => theme.COLORS.COMIC_INK};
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

  ${({ theme, $selected, $tone }) => css`
    background-color: ${$selected
      ? TAB_COLORS[$tone].bg
      : theme.COLORS.COMIC_PANEL};
    background-image: radial-gradient(
      rgba(17, 17, 17, ${$selected ? 0.12 : 0.05}) 1px,
      transparent 1px
    );
    background-size: 9px 9px;

    border: 4px solid ${theme.COLORS.COMIC_INK};
    box-shadow: ${$selected
      ? `7px 7px 0 ${theme.COLORS.COMIC_INK}`
      : `4px 4px 0 ${theme.COLORS.COMIC_INK}`};

    transform: ${$selected ? 'translate(-2px, -3px) rotate(-0.6deg)' : 'none'};

    &:hover {
      background-color: ${TAB_COLORS[$tone].bg};
      transform: translate(-2px, -3px) rotate(-0.6deg);
      box-shadow: 7px 7px 0 ${theme.COLORS.COMIC_INK};
    }

    &:active {
      transform: translate(2px, 2px);
      box-shadow: 2px 2px 0 ${theme.COLORS.COMIC_INK};
    }
  `}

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
    $selected ? theme.COLORS.COMIC_INK : theme.COLORS.COMIC_YELLOW};
  color: ${({ theme, $selected }) =>
    $selected ? theme.COLORS.COMIC_YELLOW : theme.COLORS.COMIC_INK};

  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: 18px;
  letter-spacing: 0.08em;
  line-height: 1.1;

  border: 2.5px solid ${({ theme }) => theme.COLORS.COMIC_INK};
`

export const ExperienceNavigationIcon = styled.div<{ $selected: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: 38px;
  height: 38px;

  background: ${({ theme, $selected }) =>
    $selected ? theme.COLORS.COMIC_INK : theme.COLORS.COMIC_PAPER};
  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_INK};
  box-shadow: 2px 2px 0 ${({ theme }) => theme.COLORS.COMIC_INK};
`

export const ExperienceNavigationArrow = styled.div<{ $selected: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: 30px;
  height: 30px;

  background: ${({ theme }) => theme.COLORS.COMIC_PANEL};
  border: 2.5px solid ${({ theme }) => theme.COLORS.COMIC_INK};

  transform: ${({ $selected }) => ($selected ? 'rotate(90deg)' : 'none')};
  transition: transform 0.16s ease;
`

export const ExperienceNavigationContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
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
    $selected ? TAB_COLORS[$tone].text : theme.COLORS.COMIC_INK};
  text-shadow: ${({ $selected, $tone }) =>
    $selected && $tone === 'purple' ? '2px 2px 0 #111111' : 'none'};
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
    $selected ? TAB_COLORS[$tone].text : theme.COLORS.COMIC_INK};
  opacity: ${({ $selected }) => ($selected ? 1 : 0.85)};
`

export const ExperienceContentPanel = styled.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;

  padding: 16px 18px;

  background: ${({ theme }) => theme.COLORS.COMIC_PANEL};
  border: 4px solid ${({ theme }) => theme.COLORS.COMIC_INK};
  box-shadow: 8px 8px 0 ${({ theme }) => theme.COLORS.COMIC_INK};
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
  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_INK};
  box-shadow: 4px 4px 0 ${({ theme }) => theme.COLORS.COMIC_INK};
`

export const ExperiencePanelEyebrow = styled.span`
  display: inline-block;
  margin-bottom: 4px;
  padding: 2px 8px;

  background: ${({ theme }) => theme.COLORS.COMIC_INK};
  color: ${({ theme }) => theme.COLORS.COMIC_YELLOW};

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
  color: ${({ theme }) => theme.COLORS.COMIC_INK};
`

export const ExperiencePanelDescription = styled.p`
  max-width: 520px;

  font-family: ${({ theme }) => theme.FONTS.COMIC_BODY};
  font-size: 14px;
  font-weight: 700;
  line-height: 1.45;
  color: ${({ theme }) => theme.COLORS.COMIC_INK};
`
