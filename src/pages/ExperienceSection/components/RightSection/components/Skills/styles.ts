import styled, { css } from 'styled-components'

export const SkillsItemsContainer = styled.div`
  display: flex;
  flex-direction: column;

  width: 100%;

  gap: 32px;

  animation: fadeIn 0.5s ease-in-out;
`

export const SkillsTopicContainer = styled.div`
  display: flex;
  flex-direction: column;

  width: 100%;

  gap: 16px;
`

export const SkillTitle = styled.h3`
  ${({ theme }) => css`
    font-size: ${theme.FONT_SIZE.LARGE};
    color: ${theme.COLORS.GRAY_0};

    @media (max-width: 1500px) {
      font-size: ${theme.FONT_SIZE.MEDIUM};
    }
  `}
`

export const SkillsTopicItems = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));

  gap: 14px;
`

export const SkillItem = styled.div`
  display: flex;
  flex-direction: column;

  min-height: 210px;
  padding: 18px;
  gap: 16px;

  border-radius: 22px;
  border: 1px solid ${({ theme }) => theme.COLORS.PRIMARY_SURFACE};
  background:
    radial-gradient(
      circle at top right,
      rgba(51, 209, 220, 0.08) 0%,
      transparent 36%
    ),
    linear-gradient(
      160deg,
      rgba(21, 16, 41, 0.88) 0%,
      rgba(12, 9, 27, 0.94) 100%
    );

  img {
    width: 36px;
    height: 36px;
    object-fit: contain;
  }

  svg {
    width: 36px !important;
    height: 36px !important;
  }

  transition:
    transform 0.2s ease-in-out,
    border-color 0.2s ease-in-out,
    box-shadow 0.2s ease-in-out;

  &:hover {
    transform: translateY(-3px);
    border-color: ${({ theme }) => theme.COLORS.ACCENT_WARM_SURFACE};
    box-shadow: 0 16px 32px rgba(255, 122, 26, 0.12);
  }

  @media (max-width: 925px) {
    min-height: unset;
  }
`

export const SkillIconFrame = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 64px;
  height: 64px;

  border-radius: 18px;
  border: 1px solid ${({ theme }) => theme.COLORS.ACCENT_COOL_SURFACE};
  background: rgba(51, 209, 220, 0.08);
`

export const SkillMeta = styled.div`
  display: flex;
  flex-direction: column;

  gap: 8px;
`

export const SkillType = styled.span`
  ${({ theme }) => css`
    font-family: ${theme.FONTS.PRIMARY};
    font-size: ${theme.FONT_SIZE.XSMALL};
    color: ${theme.COLORS.ACCENT_COOL_SOFT};
    font-weight: ${theme.FONT_WEIGHT.BOLD};
    letter-spacing: 0.14em;
    text-transform: uppercase;
  `}
`

export const SkillName = styled.h4`
  ${({ theme }) => css`
    font-family: ${theme.FONTS.PRIMARY};
    font-size: ${theme.FONT_SIZE.LARGE};
    color: ${theme.COLORS.GRAY_0};
    font-weight: ${theme.FONT_WEIGHT.MEDIUM};
  `}
`

export const SkillDescription = styled.p`
  ${({ theme }) => css`
    font-family: ${theme.FONTS.PRIMARY};
    font-size: ${theme.FONT_SIZE.SMALL};
    color: ${theme.COLORS.GRAY_350};
    line-height: 1.75;

    @media (max-width: 1333px) {
      font-size: ${theme.FONT_SIZE.XSMALL};
    }
  `}
`
