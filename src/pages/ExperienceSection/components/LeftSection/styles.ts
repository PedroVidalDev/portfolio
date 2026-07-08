import styled, { css } from 'styled-components'

export const ExperienceLeftSection = styled.div`
  display: flex;
  flex-direction: column;

  width: 100%;
  max-width: 400px;

  gap: 24px;

  h2 {
    font-size: ${({ theme }) => theme.FONT_SIZE.XXLARGE};
  }

  h2 span {
    font-size: ${({ theme }) => theme.FONT_SIZE.XXLARGE};
  }

  li {
    background: linear-gradient(
      90deg,
      ${({ theme }) => theme.COLORS.PRIMARY} 0%,
      ${({ theme }) => theme.COLORS.ACCENT_WARM} 100%
    );
    height: 2px;
  }

  button {
    width: 100% !important;
  }

  @media (max-width: 1000px) {
    max-width: 100%;
  }
`

interface ExperienceItemProps {
  $selected: boolean
}

export const ExperienceItem = styled.div<ExperienceItemProps>`
  display: flex;

  width: 100%;
  height: 55px;

  align-items: center;
  justify-content: space-between;

  gap: 16px;

  border: 1px solid ${({ theme }) => theme.COLORS.PRIMARY_SURFACE};
  border-radius: 12px;

  padding: 8px 16px;

  cursor: pointer;

  transition: background-color 0.3s, border-color 0.3s, transform 0.3s;

  background-color: ${({ $selected, theme }) =>
    $selected ? theme.COLORS.PRIMARY_SURFACE : 'transparent'};

  svg {
    transition: fill 0.3s;
  }

  span {
    transition: color 0.3s;
  }

  &:hover {
    border-color: ${({ theme }) => theme.COLORS.ACCENT_WARM_SURFACE};
    transform: translateX(6px);

    svg {
      fill: ${({ theme }) => theme.COLORS.ACCENT_WARM};
    }

    span {
      color: ${({ theme }) => theme.COLORS.ACCENT_WARM};
    }
  }
`

export const ExperienceItemLeftSide = styled.div`
  display: flex;
  align-items: center;

  gap: 12px;

  @media (max-width: 1500px) {
    svg {
      width: 24px;
      height: 24px;
    }
  }
`

export const ExperienceItemLabel = styled.span`
  ${({ theme }) => css`
    font-size: ${theme.FONT_SIZE.MEDIUM};
    color: ${theme.COLORS.GRAY_0};
    font-weight: ${theme.FONT_WEIGHT.MEDIUM};

    @media (max-width: 1500px) {
      font-size: ${theme.FONT_SIZE.SMALL};
    }
  `}
`
