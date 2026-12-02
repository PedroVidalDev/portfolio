import styled from 'styled-components'

export const FooterSectionContainer = styled.footer`
  width: 100%;

  background-color: ${({ theme }) => theme.COLORS.COMIC_INK};
  border-top: 4px solid ${({ theme }) => theme.COLORS.COMIC_INK};

  display: flex;
  justify-content: center;
  align-items: center;

  padding: 14px 16px;

  p {
    font-family: ${({ theme }) => theme.FONTS.COMIC_BODY};
    font-size: 13px;
    color: ${({ theme }) => theme.COLORS.COMIC_YELLOW};
    font-weight: 700;
    letter-spacing: 0.04em;
    text-align: center;
  }
`
