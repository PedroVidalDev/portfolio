import styled, { css } from 'styled-components'
import { SpiderSticker } from 'components/SpiderSticker'
import type { AppTheme } from 'themes'

type SocialTone = 'yellow' | 'cyan' | 'purple'

const getSocialBg = (theme: AppTheme, tone: SocialTone) => {
  switch (tone) {
    case 'yellow':
      return theme.COLORS.COMIC_YELLOW
    case 'cyan':
      return theme.COLORS.COMIC_CYAN
    case 'purple':
      return theme.COLORS.COMIC_PURPLE_SOFT
  }
}

export const HomeSectionContainer = styled.section`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;

  width: 100%;
  min-height: 100%;

  padding: 16px clamp(16px, 4vw, 56px);

  background-color: ${({ theme }) => theme.COLORS.COMIC_PAPER};
  background-image:
    radial-gradient(
      ${({ theme }) => theme.COLORS.COMIC_HALFTONE} 1.25px,
      transparent 1.25px
    ),
    repeating-conic-gradient(
      from -8deg at 78% 42%,
      ${({ theme }) => theme.COLORS.COMIC_RAY_HOME} 0deg 10deg,
      transparent 10deg 22deg
    );
  background-size:
    14px 14px,
    100% 100%;

  overflow-x: clip;

  @media (max-width: 1024px) {
    align-items: center;
    padding: 12px;
  }
`

export const SpiderHangingAccent = styled(SpiderSticker)`
  top: 0;
  left: 14px;

  @media (max-width: 1360px) {
    left: auto;
    right: 10px;
    width: 68px;
  }

  @media (max-width: 640px) {
    right: 18px;
    top: 4px;
    width: 54px;
  }
`

export const ComicPageSheet = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 14px;

  width: 100%;
  max-width: 1240px;

  @media (max-width: 1024px) {
    margin: auto 0;
  }
`

export const ComicMastheadStrip = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;

  padding: 7px 14px;

  background: ${({ theme }) => theme.COLORS.COMIC_PANEL};
  border: 4px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 5px 5px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};

  @media (max-width: 1024px) {
    display: none;
  }
`

export const MastheadLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
`

export const IssueBadge = styled.span`
  padding: 4px 12px;

  background: ${({ theme }) => theme.COLORS.COMIC_RED};
  color: ${({ theme }) => theme.COLORS.COMIC_ON_DARK};

  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: 20px;
  letter-spacing: 0.08em;
  line-height: 1;
  text-transform: uppercase;

  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 3px 3px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  transform: rotate(-2deg);
`

export const SeriesTitle = styled.span`
  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: clamp(20px, 2vw, 26px);
  letter-spacing: 0.08em;
  line-height: 1;
  color: ${({ theme }) => theme.COLORS.COMIC_INK};
  text-transform: uppercase;
`

export const ApprovedStamp = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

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
    color: ${({ theme }) => theme.COLORS.COMIC_PURPLE};
    text-transform: uppercase;
  }
`

export const ComicPageGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
  align-items: center;
  gap: clamp(24px, 3.5vw, 44px);

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`

export const StoryPanel = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 15px;

  padding: clamp(16px, 2vw, 26px);

  background-color: ${({ theme }) => theme.COLORS.COMIC_PANEL};
  background-image: radial-gradient(
    ${({ theme }) => theme.COLORS.COMIC_HALFTONE_ACCENT} 1.2px,
    transparent 1.2px
  );
  background-size: 10px 10px;

  border: 5px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 8px 8px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};

  @media (max-width: 1024px) {
    gap: 16px;
    padding: 20px 16px;
  }
`

export const CaptionBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;

  padding: 8px 14px;
  margin-top: -6px;

  background: ${({ theme }) => theme.COLORS.COMIC_YELLOW};
  border: 3.5px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 4px 4px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  transform: rotate(-0.6deg);
`

export const OriginLabel = styled.span`
  font-family: ${({ theme }) => theme.FONTS.COMIC_BODY};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.COLORS.COMIC_ON_LIGHT};
`

export const RoleBadge = styled.span`
  padding: 3px 10px;

  background: ${({ theme }) => theme.COLORS.COMIC_BADGE_BG};
  color: ${({ theme }) => theme.COLORS.COMIC_BADGE_TEXT};

  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: 17px;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  line-height: 1.1;
`

export const HeroTitleBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`

export const HeroLead = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;

  > span:last-child {
    font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
    font-size: clamp(28px, 3vw, 40px);
    letter-spacing: 0.06em;
    line-height: 1;
    color: ${({ theme }) => theme.COLORS.COMIC_INK};
    text-transform: uppercase;
  }
`

export const GreetingTag = styled.span`
  display: inline-block;
  padding: 4px 14px;

  background: ${({ theme }) => theme.COLORS.COMIC_CYAN};
  color: ${({ theme }) => theme.COLORS.COMIC_ON_LIGHT};

  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: clamp(24px, 2.5vw, 34px);
  letter-spacing: 0.06em;
  line-height: 1;
  text-transform: uppercase;

  border: 3.5px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 4px 4px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  transform: rotate(-3deg);
`

export const HeroName = styled.h1`
  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: clamp(44px, 5vw, 72px);
  letter-spacing: 0.04em;
  line-height: 0.92;
  text-transform: uppercase;

  ${({ theme }) =>
    theme.MODE === 'dark'
      ? css`
          color: ${theme.COLORS.COMIC_INK};
          -webkit-text-stroke: 2px ${theme.COLORS.COMIC_ON_LIGHT};
          text-shadow:
            4px 4px 0 ${theme.COLORS.COMIC_RED},
            7px 7px 0 ${theme.COLORS.COMIC_ON_LIGHT};
        `
      : css`
          color: ${theme.COLORS.COMIC_PURPLE};
          -webkit-text-stroke: 2px ${theme.COLORS.COMIC_BORDER};
          text-shadow:
            4px 4px 0 ${theme.COLORS.COMIC_YELLOW},
            7px 7px 0 ${theme.COLORS.COMIC_SHADOW};
        `}
`

export const SpeechBubble = styled.div`
  position: relative;
  padding: 13px 16px;

  background: ${({ theme }) => theme.COLORS.COMIC_PAPER};
  border: 3.5px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  border-radius: 20px;
  box-shadow: 5px 5px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};

  &::before {
    content: '';
    position: absolute;
    right: -22px;
    top: 32px;

    width: 0;
    height: 0;

    border-top: 12px solid transparent;
    border-bottom: 14px solid transparent;
    border-left: 22px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  }

  &::after {
    content: '';
    position: absolute;
    right: -15px;
    top: 35px;

    width: 0;
    height: 0;

    border-top: 9px solid transparent;
    border-bottom: 11px solid transparent;
    border-left: 17px solid ${({ theme }) => theme.COLORS.COMIC_PAPER};
  }

  @media (max-width: 1024px) {
    &::before {
      right: auto;
      left: 34px;
      top: auto;
      bottom: -22px;

      border-left: 12px solid transparent;
      border-right: 14px solid transparent;
      border-bottom: 0;
      border-top: 22px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
    }

    &::after {
      right: auto;
      left: 37px;
      top: auto;
      bottom: -15px;

      border-left: 9px solid transparent;
      border-right: 11px solid transparent;
      border-bottom: 0;
      border-top: 17px solid ${({ theme }) => theme.COLORS.COMIC_PAPER};
    }
  }
`

export const ApresentationText = styled.p`
  ${({ theme }) => css`
    font-family: ${theme.FONTS.COMIC_BODY};
    font-size: clamp(15px, 1.25vw, 17px);
    font-weight: 700;
    line-height: 1.55;
    color: ${theme.COLORS.COMIC_INK};
  `}
`

export const ActionsRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`

export const ComicCtaButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  padding: 13px 26px;

  background: ${({ theme }) => theme.COLORS.COMIC_RED};
  color: ${({ theme }) => theme.COLORS.COMIC_ON_DARK};

  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: 24px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  line-height: 1;

  border: 4px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 6px 6px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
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
    box-shadow: 8px 8px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};

    svg {
      color: ${({ theme }) =>
        theme.MODE === 'dark'
          ? theme.COLORS.COMIC_ON_LIGHT
          : theme.COLORS.COMIC_ON_DARK} !important;
    }
  }

  &:active {
    transform: translate(3px, 3px);
    box-shadow: 2px 2px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  }

  @media (max-width: 520px) {
    padding: 10px 16px;
    font-size: 19px;
    gap: 8px;
    box-shadow: 4px 4px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  }
`

export const SocialsRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`

export const SocialComicButton = styled.button<{ $tone: SocialTone }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: 48px;
  height: 48px;

  background: ${({ theme }) => theme.COLORS.COMIC_PAPER};
  border: 3.5px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 4px 4px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  cursor: pointer;

  transition:
    transform 0.14s ease,
    box-shadow 0.14s ease,
    background-color 0.14s ease;

  &:hover {
    background: ${({ theme, $tone }) => getSocialBg(theme, $tone)};
    transform: translate(-2px, -3px) rotate(-4deg);
    box-shadow: 6px 6px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};

    svg {
      color: ${({ theme }) => theme.COLORS.COMIC_ON_LIGHT} !important;
    }
  }

  &:active {
    transform: translate(2px, 2px);
    box-shadow: 1px 1px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  }

  @media (max-width: 520px) {
    width: 42px;
    height: 42px;
  }
`
