import styled, { css } from 'styled-components'

export const ExperienceItemsContainer = styled.div`
  display: grid;

  width: 100%;
  gap: 18px;

  animation: fadeIn 0.5s ease-in-out;
`

export const ExperienceItemDetails = styled.article`
  position: relative;

  display: flex;
  flex-direction: column;

  gap: 18px;
  padding: 26px 26px 24px;

  overflow: hidden;
  border-radius: 24px;
  border: 1px solid ${({ theme }) => theme.COLORS.PRIMARY_SURFACE};
  background:
    radial-gradient(
      circle at top right,
      rgba(255, 122, 26, 0.1) 0%,
      transparent 35%
    ),
    linear-gradient(
      160deg,
      rgba(21, 16, 41, 0.92) 0%,
      rgba(11, 8, 24, 0.94) 100%
    );
  box-shadow: 0 18px 36px rgba(0, 0, 0, 0.16);

  &::before {
    content: '';
    position: absolute;
    inset: 0 0 auto 0;
    height: 3px;
    background: linear-gradient(
      90deg,
      ${({ theme }) => theme.COLORS.PRIMARY} 0%,
      ${({ theme }) => theme.COLORS.ACCENT_WARM} 60%,
      ${({ theme }) => theme.COLORS.ACCENT_COOL} 100%
    );
  }

  @media (max-width: 925px) {
    padding: 22px 18px 20px;
  }
`

export const ExperienceItemDetailsHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;

  gap: 16px;
`

export const ExperienceItemDetailsLeft = styled.div`
  display: flex;
  flex-direction: column;

  gap: 10px;
`

export const ExperienceItemDate = styled.span`
  ${({ theme }) => css`
    font-family: ${theme.FONTS.PRIMARY};
    font-size: ${theme.FONT_SIZE.XSMALL};
    color: ${theme.COLORS.ACCENT_COOL_SOFT};
    font-weight: ${theme.FONT_WEIGHT.BOLD};
    letter-spacing: 0.14em;
    text-transform: uppercase;

    @media (max-width: 1333px) {
      font-size: ${theme.FONT_SIZE.XXSMALL};
    }
  `}
`

export const ExperienceItemTitle = styled.h3`
  ${({ theme }) => css`
    font-family: ${theme.FONTS.PRIMARY};
    font-size: ${theme.FONT_SIZE.LARGE};
    color: ${theme.COLORS.GRAY_0};
    font-weight: ${theme.FONT_WEIGHT.MEDIUM};
    line-height: 1.3;

    @media (max-width: 1333px) {
      font-size: ${theme.FONT_SIZE.MEDIUM};
    }
  `}
`

export const ExperienceItemCompany = styled.p`
  ${({ theme }) => css`
    font-family: ${theme.FONTS.PRIMARY};
    font-size: ${theme.FONT_SIZE.SMALL};
    color: ${theme.COLORS.ACCENT_WARM_SOFT};
    font-weight: ${theme.FONT_WEIGHT.BOLD};

    @media (max-width: 1333px) {
      font-size: ${theme.FONT_SIZE.XSMALL};
    }
  `}
`

export const ExperienceTags = styled.div`
  display: flex;
  flex-wrap: wrap;

  gap: 10px;
`

export const ExperienceTag = styled.span`
  ${({ theme }) => css`
    display: inline-flex;
    align-items: center;
    justify-content: center;

    padding: 8px 12px;

    border-radius: 999px;
    border: 1px solid ${theme.COLORS.ACCENT_WARM_SURFACE};
    background: rgba(255, 122, 26, 0.08);

    font-family: ${theme.FONTS.PRIMARY};
    font-size: ${theme.FONT_SIZE.XSMALL};
    color: ${theme.COLORS.GRAY_100};
    font-weight: ${theme.FONT_WEIGHT.MEDIUM};
  `}
`

export const ExperienceDescriptionList = styled.ul`
  ${({ theme }) => css`
    display: grid;
    gap: 10px;

    padding-left: 18px;

    li {
      font-family: ${theme.FONTS.PRIMARY};
      font-size: ${theme.FONT_SIZE.SMALL};
      color: ${theme.COLORS.GRAY_250};
      line-height: 1.75;

      @media (max-width: 1333px) {
        font-size: ${theme.FONT_SIZE.XSMALL};
      }
    }

    li::marker {
      color: ${theme.COLORS.ACCENT_WARM};
    }
  `}
`

export const ExperienceCardAction = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 42px;
  height: 42px;

  border-radius: 999px;
  border: 1px solid ${({ theme }) => theme.COLORS.ACCENT_WARM_SURFACE};
  background: rgba(255, 122, 26, 0.08);

  cursor: pointer;
  flex-shrink: 0;
  transition: transform 0.2s, background-color 0.2s, border-color 0.2s;

  &:hover {
    transform: translateY(-2px);
    background: rgba(255, 122, 26, 0.14);
    border-color: ${({ theme }) => theme.COLORS.ACCENT_WARM};
  }
`

export const IconScrap = styled.div`
  cursor: pointer;

  svg {
    transition: 0.5s;
  }

  &:hover svg {
    filter: brightness(1.25)
      drop-shadow(0px 0px 20px ${({ theme }) => theme.COLORS.ACCENT_WARM})
      drop-shadow(0px 0px 40px ${({ theme }) => theme.COLORS.ACCENT_WARM});
  }
`
