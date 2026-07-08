import styled, { css } from 'styled-components'

export const TechBadgeWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;

  gap: 8px;

  margin-bottom: 8px;
`

export const TechBadge = styled.span`
  ${({ theme }) => css`
    border: 1px solid ${theme.COLORS.ACCENT_WARM_SURFACE};
    border-radius: 999px;
    padding: 4px 10px;

    font-family: ${theme.FONTS.PRIMARY};
    font-size: ${theme.FONT_SIZE.SMALL};
    color: ${theme.COLORS.ACCENT_WARM_SOFT};
    font-weight: ${theme.FONT_WEIGHT.MEDIUM};

    background: linear-gradient(
      135deg,
      rgba(255, 122, 26, 0.14) 0%,
      rgba(123, 77, 255, 0.08) 100%
    );

    @media (max-width: 1333px) {
      font-size: ${theme.FONT_SIZE.XSMALL};
    }
  `};
`
