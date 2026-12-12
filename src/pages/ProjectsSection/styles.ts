import styled, { css, keyframes } from 'styled-components'
import { SpiderSticker } from 'components/SpiderSticker'

const panelPopIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.985);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`

export const ProjectsContainer = styled.section`
  position: relative;
  display: flex;
  flex-direction: column;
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
      from -18deg at 80% 30%,
      ${({ theme }) => theme.COLORS.COMIC_RAY_PROJECTS} 0deg 10deg,
      transparent 10deg 22deg
    );
  background-size:
    14px 14px,
    100% 100%;

  @media (max-width: 1024px) {
    justify-content: flex-start;
    padding: 16px 14px 28px;
  }
`

export const ProjectSpiderAccent = styled(SpiderSticker)`
  top: 0;
  left: 14px;

  @media (max-width: 1360px) {
    left: auto;
    right: 10px;
    width: 66px;
  }

  @media (max-width: 640px) {
    right: 8px;
    width: 52px;
  }
`

export const ProjectPageSheet = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 14px;

  width: 100%;
  max-width: 1240px;
`

export const ProjectMastheadStrip = styled.div`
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

export const ProjectMastheadLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
`

export const ProjectPageBadge = styled.span`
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

export const ProjectChapterTag = styled.span`
  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: clamp(19px, 2vw, 25px);
  letter-spacing: 0.08em;
  line-height: 1;
  color: ${({ theme }) => theme.COLORS.COMIC_INK};
  text-transform: uppercase;
`

export const ProjectStamp = styled.div`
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
    color: ${({ theme }) => theme.COLORS.COMIC_PURPLE};
    text-transform: uppercase;
  }
`

export const ProjectHeaderBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
`

export const ProjectComicTitle = styled.h1`
  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: clamp(38px, 4.2vw, 56px);
  letter-spacing: 0.04em;
  line-height: 0.96;
  text-transform: uppercase;

  ${({ theme }) =>
    theme.MODE === 'dark'
      ? css`
          color: ${theme.COLORS.COMIC_INK};
          -webkit-text-stroke: 1.5px ${theme.COLORS.COMIC_ON_LIGHT};
          text-shadow:
            4px 4px 0 ${theme.COLORS.COMIC_RED},
            6px 6px 0 ${theme.COLORS.COMIC_ON_LIGHT};

          span {
            color: ${theme.COLORS.COMIC_CYAN};
            -webkit-text-stroke: 0;
            text-shadow: 3px 3px 0 ${theme.COLORS.COMIC_ON_LIGHT};
          }
        `
      : css`
          color: ${theme.COLORS.COMIC_RED};
          -webkit-text-stroke: 2px ${theme.COLORS.COMIC_BORDER};
          text-shadow:
            4px 4px 0 ${theme.COLORS.COMIC_YELLOW},
            6px 6px 0 ${theme.COLORS.COMIC_SHADOW};

          span {
            color: ${theme.COLORS.COMIC_INK};
            -webkit-text-stroke: 0;
            text-shadow: 3px 3px 0 ${theme.COLORS.COMIC_YELLOW};
          }
        `}
`

export const MissionSelectorRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
`

export const MissionTabButton = styled.button<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  cursor: pointer;

  ${({ theme, $active }) => css`
    background: ${$active
      ? theme.COLORS.COMIC_YELLOW
      : theme.COLORS.COMIC_PANEL};
    border: 3.5px solid ${theme.COLORS.COMIC_BORDER};
    box-shadow: ${$active
      ? `5px 5px 0 ${theme.COLORS.COMIC_SHADOW}`
      : `3px 3px 0 ${theme.COLORS.COMIC_SHADOW}`};
    transform: ${$active ? 'translate(-2px, -2px) rotate(-1deg)' : 'none'};

    span {
      padding: 2px 6px;
      background: ${$active
        ? theme.COLORS.COMIC_BADGE_BG
        : theme.COLORS.COMIC_PURPLE};
      color: ${$active
        ? theme.COLORS.COMIC_BADGE_TEXT
        : theme.COLORS.COMIC_ON_DARK};
      font-family: ${theme.FONTS.COMIC_DISPLAY};
      font-size: 16px;
      letter-spacing: 0.06em;
    }

    strong {
      font-family: ${theme.FONTS.COMIC_DISPLAY};
      font-size: 20px;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: ${$active ? theme.COLORS.COMIC_ON_LIGHT : theme.COLORS.COMIC_INK};
    }

    &:hover {
      background: ${theme.COLORS.COMIC_YELLOW};
      transform: translate(-2px, -2px) rotate(-1deg);
      box-shadow: 5px 5px 0 ${theme.COLORS.COMIC_SHADOW};

      strong {
        color: ${theme.COLORS.COMIC_ON_LIGHT};
      }
    }
  `}

  transition:
    transform 0.14s ease,
    box-shadow 0.14s ease,
    background-color 0.14s ease;
`

export const ProjectShowcase = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.02fr) minmax(0, 0.98fr);
  align-items: stretch;
  gap: clamp(22px, 3vw, 36px);

  animation: ${panelPopIn} 0.28s ease-out;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`

export const ProjectBody = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;

  padding: clamp(16px, 2vw, 26px);

  background: ${({ theme }) => theme.COLORS.COMIC_PANEL};
  background-image: radial-gradient(
    ${({ theme }) => theme.COLORS.COMIC_HALFTONE_ACCENT} 1.2px,
    transparent 1.2px
  );
  background-size: 10px 10px;

  border: 5px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 8px 8px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
`

export const ProjectMetaRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`

export const ProjectCounter = styled.div`
  padding: 5px 14px;

  background: ${({ theme }) => theme.COLORS.COMIC_YELLOW};
  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 3px 3px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  transform: rotate(-1deg);

  strong {
    font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
    font-size: 20px;
    letter-spacing: 0.08em;
    color: ${({ theme }) => theme.COLORS.COMIC_ON_LIGHT};
  }
`

export const ProjectControls = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`

export const ProjectControlButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: 42px;
  height: 42px;

  background: ${({ theme }) => theme.COLORS.COMIC_PAPER};
  border: 3.5px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 3px 3px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  cursor: pointer;

  transition:
    transform 0.14s ease,
    box-shadow 0.14s ease,
    background-color 0.14s ease;

  &:hover {
    background: ${({ theme }) => theme.COLORS.COMIC_CYAN};
    transform: translate(-2px, -2px);
    box-shadow: 5px 5px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};

    svg {
      color: ${({ theme }) => theme.COLORS.COMIC_ON_LIGHT} !important;
    }
  }

  &:active {
    transform: translate(1px, 1px);
    box-shadow: 1px 1px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  }
`

export const ProjectInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`

export const ProjectTitle = styled.h2`
  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: clamp(36px, 3.8vw, 52px);
  letter-spacing: 0.04em;
  line-height: 0.98;
  text-transform: uppercase;

  ${({ theme }) =>
    theme.MODE === 'dark'
      ? css`
          color: ${theme.COLORS.COMIC_INK};
          -webkit-text-stroke: 1.5px ${theme.COLORS.COMIC_ON_LIGHT};
          text-shadow:
            3px 3px 0 ${theme.COLORS.COMIC_RED},
            5px 5px 0 ${theme.COLORS.COMIC_ON_LIGHT};
        `
      : css`
          color: ${theme.COLORS.COMIC_PURPLE};
          -webkit-text-stroke: 1.8px ${theme.COLORS.COMIC_BORDER};
          text-shadow:
            3px 3px 0 ${theme.COLORS.COMIC_YELLOW},
            5px 5px 0 ${theme.COLORS.COMIC_SHADOW};
        `}
`

export const ProjectTechWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`

export const ProjectTechBadge = styled.span<{ $alt: boolean }>`
  padding: 4px 10px;

  background: ${({ theme, $alt }) =>
    $alt ? theme.COLORS.COMIC_YELLOW : theme.COLORS.COMIC_CYAN};
  color: ${({ theme }) => theme.COLORS.COMIC_ON_LIGHT};

  font-family: ${({ theme }) => theme.FONTS.COMIC_BODY};
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;

  border: 2.5px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 2px 2px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
`

export const ProjectDescriptionBubble = styled.p`
  padding: 16px 18px;

  background: ${({ theme }) => theme.COLORS.COMIC_PAPER};
  border: 3.5px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  border-radius: 16px;
  box-shadow: 4px 4px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};

  font-family: ${({ theme }) => theme.FONTS.COMIC_BODY};
  font-size: clamp(14px, 1.15vw, 16px);
  font-weight: 700;
  line-height: 1.55;
  color: ${({ theme }) => theme.COLORS.COMIC_INK};
`

export const ProjectActionRow = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
`

export const ProjectComicButton = styled.button<{
  $variant: 'primary' | 'secondary'
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  padding: 12px 22px;

  ${({ theme, $variant }) => css`
    background: ${$variant === 'primary'
      ? theme.COLORS.COMIC_RED
      : theme.COLORS.COMIC_YELLOW};
    color: ${$variant === 'primary'
      ? theme.COLORS.COMIC_ON_DARK
      : theme.COLORS.COMIC_ON_LIGHT};

    font-family: ${theme.FONTS.COMIC_DISPLAY};
    font-size: 21px;
    letter-spacing: 0.07em;
    text-transform: uppercase;
    line-height: 1;

    border: 4px solid ${theme.COLORS.COMIC_BORDER};
    box-shadow: 5px 5px 0 ${theme.COLORS.COMIC_SHADOW};
    cursor: pointer;

    &:hover {
      background: ${$variant === 'primary'
        ? theme.MODE === 'dark'
          ? theme.COLORS.COMIC_CYAN
          : theme.COLORS.COMIC_PURPLE
        : theme.COLORS.COMIC_CYAN};
      color: ${$variant === 'primary' && theme.MODE !== 'dark'
        ? theme.COLORS.COMIC_ON_DARK
        : theme.COLORS.COMIC_ON_LIGHT};
      transform: translate(-2px, -2px) rotate(-1deg);
      box-shadow: 7px 7px 0 ${theme.COLORS.COMIC_SHADOW};

      svg {
        color: ${$variant === 'primary' && theme.MODE !== 'dark'
          ? theme.COLORS.COMIC_ON_DARK
          : theme.COLORS.COMIC_ON_LIGHT} !important;
      }
    }

    &:active {
      transform: translate(2px, 2px);
      box-shadow: 2px 2px 0 ${theme.COLORS.COMIC_SHADOW};
    }
  `}

  transition:
    transform 0.14s ease,
    box-shadow 0.14s ease,
    background-color 0.14s ease,
    color 0.14s ease;
`

export const ProjectVisualFrame = styled.div`
  position: relative;
  display: flex;
  padding-top: 12px;
  padding-right: 12px;
`

export const ProjectVisual = styled.div<{
  $clickable: boolean
}>`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;

  width: 100%;
  min-height: clamp(290px, 46dvh, 410px);
  overflow: hidden;

  background-color: ${({ theme }) => theme.COLORS.COMIC_BADGE_BG};

  border: 5px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 10px 10px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  transform: rotate(0.9deg);
  cursor: ${({ $clickable }) => ($clickable ? 'pointer' : 'default')};

  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease;

  &:hover {
    transform: rotate(0deg) translate(-2px, -2px);
    box-shadow: 12px 12px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  }

  @media (max-width: 980px) {
    min-height: 310px;
  }
`

export const ProjectVisualImage = styled.img`
  position: absolute;
  inset: 0;
  z-index: 0;

  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: center;
  pointer-events: none;
`

export const ProjectVisualScrim = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background: linear-gradient(
    180deg,
    rgba(17, 17, 17, 0.08) 0%,
    rgba(17, 17, 17, 0.25) 55%,
    rgba(17, 17, 17, 0.88) 100%
  );
`

export const ProjectVisualHalftone = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background-image: radial-gradient(
    rgba(17, 17, 17, 0.18) 1px,
    transparent 1px
  );
  background-size: 7px 7px;
  opacity: 0.45;
`

export const ProjectVisualContent = styled.div`
  position: relative;
  z-index: 2;

  display: flex;
  flex-direction: column;
  gap: 2px;

  margin: 16px;
  padding: 12px 16px;

  background: ${({ theme }) => theme.COLORS.COMIC_YELLOW};
  border: 3.5px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 4px 4px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
`

export const ProjectVisualTitle = styled.strong`
  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: 26px;
  letter-spacing: 0.05em;
  line-height: 1;
  text-transform: uppercase;
  color: ${({ theme }) => theme.COLORS.COMIC_ON_LIGHT};
`

export const ProjectVisualTechs = styled.span`
  font-family: ${({ theme }) => theme.FONTS.COMIC_BODY};
  font-size: 13px;
  font-weight: 700;
  color: ${({ theme }) => theme.COLORS.COMIC_ON_LIGHT};
`

export const ProjectBurstAnchor = styled.div`
  position: absolute;
  top: -16px;
  right: -12px;
  z-index: 5;

  @media (max-width: 540px) {
    transform: scale(0.8);
    transform-origin: top right;
  }
`
