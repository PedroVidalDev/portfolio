import styled, { css } from 'styled-components'

export const HomeSectionContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  width: 100%;
  min-height: 100vh;

  padding: 120px 10% 72px;
  gap: 40px;

  scroll-margin-top: 96px;
  scroll-snap-align: start;
  animation: fadeIn 0.5s ease-in-out;

  @media (max-width: 1084px) {
    justify-content: center;
    flex-direction: column;
    padding: 112px 10% 64px;
  }
`

export const SubTitle = styled.span`
  ${({ theme }) => css`
    width: 100%;

    font-family: ${theme.FONTS.PRIMARY};
    font-size: ${theme.FONT_SIZE.SMALL};
    color: ${theme.COLORS.ACCENT_WARM_SOFT};
    font-weight: ${theme.FONT_WEIGHT.MEDIUM};
    text-align: justify;
    letter-spacing: 0.18em;
    text-transform: uppercase;

    @media (max-width: 1500px) {
      font-size: ${theme.FONT_SIZE.XSMALL};
    }

    @media (max-width: 1084px) {
      text-align: center;
    }
  `};
`

export const ApresentationText = styled.p`
  ${({ theme }) => css`
    width: 100%;
    max-width: 620px;

    font-family: ${theme.FONTS.PRIMARY};
    font-size: ${theme.FONT_SIZE.SMALL};
    color: ${theme.COLORS.GRAY_350};
    font-weight: ${theme.FONT_WEIGHT.MEDIUM};
    text-align: justify;
    line-height: 1.8;

    @media (max-width: 1500px) {
      font-size: ${theme.FONT_SIZE.XSMALL};
    }

    @media (max-width: 1084px) {
      text-align: center;
      max-width: 400px;
    }
  `};
`

export const TextsContainer = styled.div`
  display: flex;
  flex-direction: column;

  width: 100%;
  max-width: 720px;
  padding-right: 14%;

  gap: 20px;

  text-align: center;

  @media (max-width: 1084px) {
    width: 100%;
    padding-right: 0;
    justify-content: center;
    align-items: center;

    h2 {
      text-align: center;
    }
  }
`
