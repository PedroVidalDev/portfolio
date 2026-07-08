import styled, { css } from 'styled-components'

export const FooterSectionContainer = styled.footer`
  width: 100%;

  background-color: ${({ theme }) => theme.COLORS.SURFACE_0};
  border-top: 1px solid rgba(255, 255, 255, 0.06);

  display: flex;
  justify-content: center;
  align-items: center;

  padding: 18px 0;

  p {
    ${({ theme }) => css`
      font-family: ${theme.FONTS.PRIMARY};
      font-size: ${theme.FONT_SIZE.SMALL};
      color: ${theme.COLORS.GRAY_400};
      font-weight: ${theme.FONT_WEIGHT.MEDIUM};
    `};
  }
`
