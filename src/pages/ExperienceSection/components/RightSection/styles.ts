import styled, { css } from 'styled-components'

export const RightSectionContainer = styled.div`
  width: 100%;
  min-width: 370px;

  display: flex;
  flex-direction: column;

  align-items: flex-start;
  justify-content: flex-start;

  border-radius: 24px;

  padding: 32px 48px;

  background: ${({ theme }) => theme.COLORS.SURFACE_1};
  border: 1px solid ${({ theme }) => theme.COLORS.PRIMARY_SURFACE};
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.22);

  overflow-y: visible;

  @media (max-width: 1000px) {
    min-width: 100%;
    overflow-y: visible;
    padding: 28px 24px;
  }
`

export const RightSectionContainerTitle = styled.h2`
  ${({ theme }) => css`
    font-size: ${theme.FONT_SIZE.XXLARGE};
    color: ${theme.COLORS.GRAY_0};

    @media (max-width: 1500px) {
      font-size: ${theme.FONT_SIZE.XLARGE};
    }
  `}

  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid ${({ theme }) => theme.COLORS.ACCENT_WARM_SURFACE};
`

export const ExperienceItemsContainer = styled.div`
  display: flex;
  flex-direction: column;

  width: 100%;

  animation: fadeIn 0.5s ease-in-out;
`

export const ExperienceItemDetails = styled.div`
  display: flex;
  flex-direction: row;

  width: 100%;

  justify-content: space-between;
  align-items: center;

  color: ${({ theme }) => theme.COLORS.GRAY_0};

  padding: 32px 0;
  border-bottom: 1px solid ${({ theme }) => theme.COLORS.PRIMARY_SURFACE};

  span {
    ${({ theme }) => css`
      font-size: ${theme.FONT_SIZE.XSMALL};
      color: ${theme.COLORS.ACCENT_COOL_SOFT};
      font-weight: ${theme.FONT_WEIGHT.BOLD};

      @media (max-width: 1500px) {
        font-size: ${theme.FONT_SIZE.XXSMALL};
      }
    `}
  }

  h3 {
    ${({ theme }) => css`
      font-size: ${theme.FONT_SIZE.LARGE};
      color: ${theme.COLORS.GRAY_0};

      @media (max-width: 1500px) {
        font-size: ${theme.FONT_SIZE.MEDIUM};
      }
    `}
  }

  h4 {
    ${({ theme }) => css`
      font-size: ${theme.FONT_SIZE.XSMALL};
      color: ${theme.COLORS.ACCENT_WARM};
      font-weight: ${theme.FONT_WEIGHT.BOLD};

      @media (max-width: 1500px) {
        font-size: ${theme.FONT_SIZE.XXSMALL};
      }
    `}
  }

  p {
    ${({ theme }) => css`
      font-size: ${theme.FONT_SIZE.SMALL};
      color: ${theme.COLORS.GRAY_600};
      font-weight: ${theme.FONT_WEIGHT.BOLD};

      @media (max-width: 1500px) {
        font-size: ${theme.FONT_SIZE.XSMALL};
      }
    `}
  }

  ul li {
    ${({ theme }) => css`
      font-size: ${theme.FONT_SIZE.SMALL};
      color: ${theme.COLORS.GRAY_200};

      @media (max-width: 1500px) {
        font-size: ${theme.FONT_SIZE.XSMALL};
      }
    `}
  }
`

export const ExperienceItemDetailsLeft = styled.div`
  display: flex;
  flex-direction: column;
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
