import styled, { css } from 'styled-components'

export const ExperienceContainer = styled.div`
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

export const ExperienceHero = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;

  gap: 24px;

  @media (max-width: 1040px) {
    flex-direction: column;
    align-items: flex-start;
  }
`

export const ExperienceHeroCopy = styled.div`
  display: flex;
  flex-direction: column;

  max-width: 720px;
  gap: 16px;

  h2 {
    text-align: left;
  }
`

export const ExperienceIntro = styled.p`
  ${({ theme }) => css`
    max-width: 680px;

    font-family: ${theme.FONTS.PRIMARY};
    font-size: ${theme.FONT_SIZE.SMALL};
    color: ${theme.COLORS.GRAY_350};
    font-weight: ${theme.FONT_WEIGHT.MEDIUM};
    line-height: 1.85;

    @media (max-width: 1333px) {
      font-size: ${theme.FONT_SIZE.XSMALL};
    }
  `}
`

export const ExperienceActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;

  @media (max-width: 1040px) {
    width: 100%;
    justify-content: flex-start;
  }
`

export const ExperienceNavigationGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));

  gap: 18px;

  @media (max-width: 1180px) {
    grid-template-columns: 1fr;
  }
`

interface ExperienceNavigationCardProps {
  $selected: boolean
}

export const ExperienceNavigationCard = styled.button<ExperienceNavigationCardProps>`
  position: relative;

  display: flex;
  flex-direction: column;

  padding: 24px;
  gap: 18px;

  border-radius: 24px;
  border: 1px solid
    ${({ $selected, theme }) =>
      $selected
        ? theme.COLORS.ACCENT_WARM_SURFACE
        : theme.COLORS.PRIMARY_SURFACE};

  background:
    radial-gradient(
      circle at top right,
      ${({ $selected }) =>
          $selected ? 'rgba(255, 122, 26, 0.18)' : 'rgba(123, 77, 255, 0.14)'}
        0%,
      transparent 46%
    ),
    linear-gradient(
      160deg,
      rgba(21, 16, 41, 0.96) 0%,
      rgba(9, 7, 20, 0.94) 100%
    );
  box-shadow: ${({ $selected }) =>
    $selected
      ? '0 24px 48px rgba(255, 122, 26, 0.12)'
      : '0 18px 36px rgba(0, 0, 0, 0.18)'};

  cursor: pointer;
  text-align: left;

  transition:
    transform 0.24s ease,
    border-color 0.24s ease,
    box-shadow 0.24s ease,
    background 0.24s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: ${({ theme }) => theme.COLORS.ACCENT_WARM_SURFACE};
    box-shadow: 0 24px 48px rgba(255, 122, 26, 0.14);
  }
`

export const ExperienceNavigationTop = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;

  gap: 16px;
`

export const ExperienceNavigationMeta = styled.div`
  display: flex;
  align-items: center;

  gap: 14px;
`

export const ExperienceNavigationIndex = styled.span`
  ${({ theme }) => css`
    font-family: ${theme.FONTS.PRIMARY};
    font-size: ${theme.FONT_SIZE.XSMALL};
    color: ${theme.COLORS.ACCENT_WARM_SOFT};
    font-weight: ${theme.FONT_WEIGHT.BOLD};
    letter-spacing: 0.22em;
    text-transform: uppercase;
  `}
`

export const ExperienceNavigationIcon = styled.div<ExperienceNavigationCardProps>`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 48px;
  height: 48px;

  border-radius: 16px;
  border: 1px solid
    ${({ $selected, theme }) =>
      $selected
        ? theme.COLORS.ACCENT_WARM_SURFACE
        : theme.COLORS.PRIMARY_SURFACE};
  background: ${({ $selected, theme }) =>
    $selected ? 'rgba(255, 122, 26, 0.1)' : theme.COLORS.SURFACE_2};

  flex-shrink: 0;
`

export const ExperienceNavigationArrow = styled.div<ExperienceNavigationCardProps>`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 36px;
  height: 36px;

  border-radius: 999px;
  border: 1px solid
    ${({ $selected, theme }) =>
      $selected
        ? theme.COLORS.ACCENT_WARM_SURFACE
        : theme.COLORS.PRIMARY_SURFACE};
  background: ${({ theme }) => theme.COLORS.SURFACE_2};

  flex-shrink: 0;
`

export const ExperienceNavigationContent = styled.div`
  display: flex;
  flex-direction: column;

  gap: 10px;
`

export const ExperienceNavigationTitle = styled.h3`
  ${({ theme }) => css`
    font-family: ${theme.FONTS.PRIMARY};
    font-size: ${theme.FONT_SIZE.XLARGE};
    color: ${theme.COLORS.GRAY_0};
    font-weight: ${theme.FONT_WEIGHT.MEDIUM};
  `}
`

export const ExperienceNavigationDescription = styled.p`
  ${({ theme }) => css`
    font-family: ${theme.FONTS.PRIMARY};
    font-size: ${theme.FONT_SIZE.SMALL};
    color: ${theme.COLORS.GRAY_500};
    font-weight: ${theme.FONT_WEIGHT.REGULAR};
    line-height: 1.75;

    @media (max-width: 1333px) {
      font-size: ${theme.FONT_SIZE.XSMALL};
    }
  `}
`

export const ExperienceContentPanel = styled.div`
  position: relative;

  display: flex;
  flex-direction: column;

  padding: 34px 36px 36px;
  gap: 28px;

  overflow: hidden;
  border-radius: 32px;
  border: 1px solid ${({ theme }) => theme.COLORS.PRIMARY_SURFACE};
  background:
    radial-gradient(
      circle at top right,
      rgba(255, 122, 26, 0.11) 0%,
      transparent 32%
    ),
    radial-gradient(
      circle at top left,
      rgba(51, 209, 220, 0.08) 0%,
      transparent 28%
    ),
    linear-gradient(
      160deg,
      rgba(20, 15, 42, 0.98) 0%,
      rgba(9, 7, 20, 0.97) 100%
    );
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.24);

  @media (max-width: 925px) {
    padding: 28px 22px 24px;
  }
`

export const ExperienceContentHeader = styled.div`
  position: relative;
  z-index: 1;

  display: flex;
  flex-direction: column;

  max-width: 720px;
  gap: 10px;
`

export const ExperiencePanelEyebrow = styled.span`
  ${({ theme }) => css`
    font-family: ${theme.FONTS.PRIMARY};
    font-size: ${theme.FONT_SIZE.XSMALL};
    color: ${theme.COLORS.ACCENT_WARM_SOFT};
    font-weight: ${theme.FONT_WEIGHT.BOLD};
    letter-spacing: 0.18em;
    text-transform: uppercase;
  `}
`

export const ExperiencePanelTitle = styled.h3`
  ${({ theme }) => css`
    font-family: ${theme.FONTS.PRIMARY};
    font-size: clamp(${theme.FONT_SIZE.XLARGE}, 2.8vw, ${theme.FONT_SIZE.XXXLARGE});
    color: ${theme.COLORS.GRAY_0};
    font-weight: ${theme.FONT_WEIGHT.MEDIUM};
    line-height: 1.1;
  `}
`

export const ExperiencePanelDescription = styled.p`
  ${({ theme }) => css`
    font-family: ${theme.FONTS.PRIMARY};
    font-size: ${theme.FONT_SIZE.SMALL};
    color: ${theme.COLORS.GRAY_350};
    font-weight: ${theme.FONT_WEIGHT.REGULAR};
    line-height: 1.8;

    @media (max-width: 1333px) {
      font-size: ${theme.FONT_SIZE.XSMALL};
    }
  `}
`
