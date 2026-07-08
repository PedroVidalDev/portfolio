import styled, { css, keyframes } from 'styled-components'

export type ProjectTransitionStage = 'entered' | 'exiting' | 'entering'

const fadeOutProject = keyframes`
  from {
    opacity: 1;
    transform: translateY(0) scale(1);
    filter: blur(0);
  }

  to {
    opacity: 0;
    transform: translateY(18px) scale(0.985);
    filter: blur(8px);
  }
`

const fadeInProject = keyframes`
  from {
    opacity: 0;
    transform: translateY(18px) scale(0.985);
    filter: blur(8px);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
    filter: blur(0);
  }
`

const transitionStageStyles = css<{ $transitionStage: ProjectTransitionStage }>`
  animation-duration: 0.26s;
  animation-timing-function: ease;
  animation-fill-mode: forwards;
  will-change: opacity, transform, filter;

  ${({ $transitionStage }) => {
    if ($transitionStage === 'exiting') {
      return css`
        animation-name: ${fadeOutProject};
      `
    }

    if ($transitionStage === 'entering') {
      return css`
        animation-name: ${fadeInProject};
      `
    }

    return css`
      animation-name: none;
      opacity: 1;
      transform: translateY(0) scale(1);
      filter: blur(0);
    `
  }}
`

export const ProjectsContainer = styled.div`
  display: flex;
  flex-direction: column;

  width: 100%;
  min-height: 100vh;

  padding: 120px 10% 80px;
  gap: 28px;

  scroll-margin-top: 96px;
  scroll-snap-align: start;
  animation: fadeIn 0.5s ease-in-out;

  @media (max-width: 925px) {
    padding: 112px 10% 72px;
  }
`

export const ProjectsHeader = styled.div`
  display: flex;

  align-items: center;
  justify-content: center;

  h2 {
    font-size: ${({ theme }) => theme.FONT_SIZE.XXLARGE};
    text-align: left !important;
  }

  h2 span {
    font-size: ${({ theme }) => theme.FONT_SIZE.XXLARGE};
  }
`

export const ProjectsDeck = styled.div`
  display: flex;
  flex-direction: column;
`

export const ProjectShowcase = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(360px, 1.05fr);

  min-height: 560px;
  overflow: hidden;

  border-radius: 28px;
  border: 1px solid ${({ theme }) => theme.COLORS.PRIMARY_SURFACE};
  background:
    linear-gradient(
      140deg,
      rgba(24, 17, 49, 0.98) 0%,
      rgba(12, 10, 28, 0.96) 100%
    );
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.24);

  @media (max-width: 1180px) {
    grid-template-columns: 1fr;
    min-height: unset;
  }
`

export const ProjectBody = styled.div<{
  $transitionStage: ProjectTransitionStage
}>`
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  gap: 28px;
  padding: 40px;

  ${transitionStageStyles}

  @media (max-width: 1180px) {
    order: 2;
    padding: 28px 24px 32px;
  }
`

export const ProjectMetaRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;

  gap: 16px;
`

export const ProjectCounter = styled.div`
  display: flex;
  flex-direction: column;

  gap: 8px;

  strong {
    ${({ theme }) => css`
      font-family: ${theme.FONTS.PRIMARY};
      font-size: ${theme.FONT_SIZE.XSMALL};
      color: ${theme.COLORS.ACCENT_WARM_SOFT};
      font-weight: ${theme.FONT_WEIGHT.BOLD};
      letter-spacing: 0.24em;
      text-transform: uppercase;
    `}
  }

  span {
    ${({ theme }) => css`
      font-family: ${theme.FONTS.PRIMARY};
      font-size: ${theme.FONT_SIZE.MEDIUM};
      color: ${theme.COLORS.GRAY_500};
      font-weight: ${theme.FONT_WEIGHT.MEDIUM};

      @media (max-width: 1333px) {
        font-size: ${theme.FONT_SIZE.SMALL};
      }
    `}
  }
`

export const ProjectControls = styled.div`
  display: flex;
  align-items: center;

  gap: 12px;
`

export const ProjectControlButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 42px;
  height: 42px;

  border-radius: 999px;
  border: 1px solid ${({ theme }) => theme.COLORS.PRIMARY_SURFACE};
  background: ${({ theme }) => theme.COLORS.SURFACE_2};

  cursor: pointer;
  transition: transform 0.2s, border-color 0.2s, background-color 0.2s;

  &:hover {
    transform: translateY(-2px);
    border-color: ${({ theme }) => theme.COLORS.ACCENT_WARM_SURFACE};
    background-color: rgba(255, 122, 26, 0.08);
  }
`

export const ProjectInfo = styled.div`
  display: flex;
  flex-direction: column;

  gap: 18px;
`

export const ProjectTitle = styled.h3`
  ${({ theme }) => css`
    font-family: ${theme.FONTS.PRIMARY};
    font-size: clamp(${theme.FONT_SIZE.XXLARGE}, 3.2vw, ${theme.FONT_SIZE.XXXXLARGE});
    color: ${theme.COLORS.GRAY_0};
    font-weight: ${theme.FONT_WEIGHT.MEDIUM};
    line-height: 1.05;
  `}
`

export const ProjectDescription = styled.p`
  ${({ theme }) => css`
    max-width: 520px;

    font-family: ${theme.FONTS.PRIMARY};
    font-size: ${theme.FONT_SIZE.SMALL};
    color: ${theme.COLORS.GRAY_350};
    font-weight: ${theme.FONT_WEIGHT.REGULAR};
    line-height: 1.85;

    @media (max-width: 1333px) {
      font-size: ${theme.FONT_SIZE.XSMALL};
    }
  `}
`

export const ProjectActionRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  gap: 18px;
  flex-wrap: wrap;
`

interface ProjectVisualProps {
  $image: string
  $transitionStage: ProjectTransitionStage
}

export const ProjectVisual = styled.div<ProjectVisualProps>`
  position: relative;
  min-height: 100%;

  overflow: hidden;
  border-left: 1px solid rgba(255, 255, 255, 0.04);

  background-image:
    linear-gradient(
      180deg,
      rgba(9, 7, 20, 0.12) 0%,
      rgba(9, 7, 20, 0.54) 100%
    ),
    linear-gradient(
      135deg,
      rgba(123, 77, 255, 0.22) 0%,
      rgba(255, 122, 26, 0.1) 100%
    ),
    url(${({ $image }) => $image});
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;

  ${transitionStageStyles}

  &::after {
    content: '';
    position: absolute;
    inset: auto 0 0 0;
    height: 48%;
    background: linear-gradient(
      180deg,
      rgba(9, 7, 20, 0) 0%,
      rgba(9, 7, 20, 0.88) 100%
    );
  }

  @media (max-width: 1180px) {
    order: 1;
    min-height: 360px;
    border-left: 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.04);
  }

  @media (max-width: 640px) {
    min-height: 300px;
  }
`

export const ProjectVisualContent = styled.div`
  position: absolute;
  inset: auto 24px 24px 24px;
  z-index: 1;

  display: flex;
  flex-direction: column;

  gap: 10px;
`

export const ProjectVisualTitle = styled.span`
  ${({ theme }) => css`
    font-family: ${theme.FONTS.PRIMARY};
    font-size: ${theme.FONT_SIZE.XLARGE};
    color: ${theme.COLORS.GRAY_0};
    font-weight: ${theme.FONT_WEIGHT.MEDIUM};
  `}
`

export const ProjectVisualTechs = styled.span`
  ${({ theme }) => css`
    font-family: ${theme.FONTS.PRIMARY};
    font-size: ${theme.FONT_SIZE.XSMALL};
    color: ${theme.COLORS.GRAY_200};
    font-weight: ${theme.FONT_WEIGHT.MEDIUM};
    letter-spacing: 0.08em;
    text-transform: uppercase;
  `}
`
