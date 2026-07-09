import styled, { css } from 'styled-components'

export const GitOverviewContainer = styled.div`
  display: flex;

  width: 100%;

  justify-content: space-between;

  @media (max-width: 1084px) {
    gap: 32px;
    max-width: fit-content;
  }
`

export const GitOverviewItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;

  &:nth-child(1) strong {
    color: ${({ theme }) => theme.COLORS.PRIMARY};
  }

  &:nth-child(2) strong {
    color: ${({ theme }) => theme.COLORS.LIGHT_PRIMARY};
  }

  &:nth-child(3) strong {
    color: ${({ theme }) => theme.COLORS.ACCENT_WARM};
  }

  strong {
    ${({ theme }) => css`
      width: 100%;

      text-align: center;

      font-family: ${theme.FONTS.PRIMARY};
      font-size: ${theme.FONT_SIZE.XXXLARGE};
      color: ${theme.COLORS.PRIMARY};
      font-weight: ${theme.FONT_WEIGHT.BOLD};

      @media (max-width: 1500px) {
        font-size: ${theme.FONT_SIZE.XXLARGE};
      }

      @media (max-width: 1084px) {
        font-size: ${theme.FONT_SIZE.XLARGE};
      }
    `};
  }

  span {
    ${({ theme }) => css`
      width: 100%;

      text-align: center;

      font-family: ${theme.FONTS.PRIMARY};
      font-size: ${theme.FONT_SIZE.MEDIUM};
      color: ${theme.COLORS.GRAY_0};
      font-weight: ${theme.FONT_WEIGHT.BOLD};

      @media (max-width: 1500px) {
        font-size: ${theme.FONT_SIZE.XSMALL};
      }

      @media (max-width: 1084px) {
        font-size: ${theme.FONT_SIZE.XXSMALL};
      }
    `};
  }
`
