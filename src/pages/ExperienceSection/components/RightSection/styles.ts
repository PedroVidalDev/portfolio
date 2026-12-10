import styled from 'styled-components'

export const ExperienceItemsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
  width: 100%;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`

export const ExperienceItemDetails = styled.article`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 14px;

  padding: 20px;

  background: ${({ theme }) => theme.COLORS.COMIC_PAPER};
  background-image: radial-gradient(
    ${({ theme }) => theme.COLORS.COMIC_HALFTONE} 1px,
    transparent 1px
  );
  background-size: 9px 9px;

  border: 4px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 6px 6px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};

  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;

  &:hover {
    transform: translate(-2px, -2px);
    box-shadow: 8px 8px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  }
`

export const ExperienceItemDetailsHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
`

export const ExperienceItemDetailsLeft = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`

export const ExperienceItemDate = styled.span`
  width: fit-content;
  padding: 3px 10px;

  background: ${({ theme }) => theme.COLORS.COMIC_BADGE_BG};
  color: ${({ theme }) => theme.COLORS.COMIC_BADGE_TEXT};

  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: 16px;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  line-height: 1.1;
`

export const ExperienceItemTitle = styled.h4`
  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: clamp(24px, 2.2vw, 30px);
  letter-spacing: 0.04em;
  line-height: 1.05;
  text-transform: uppercase;
  color: ${({ theme }) => theme.COLORS.COMIC_INK};
`

export const ExperienceItemCompany = styled.span`
  font-family: ${({ theme }) => theme.FONTS.COMIC_BODY};
  font-size: 15px;
  font-weight: 700;
  color: ${({ theme }) => theme.COLORS.COMIC_PURPLE};
`

export const ExperienceCardAction = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  width: 42px;
  height: 42px;

  background: ${({ theme }) => theme.COLORS.COMIC_YELLOW};
  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 3px 3px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  cursor: pointer;

  transition:
    transform 0.14s ease,
    box-shadow 0.14s ease,
    background-color 0.14s ease;

  &:hover {
    background: ${({ theme }) => theme.COLORS.COMIC_CYAN};
    transform: translate(-2px, -2px);
    box-shadow: 5px 5px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  }
`

export const ExperienceTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`

export const ExperienceTag = styled.span`
  padding: 4px 10px;

  background: ${({ theme }) => theme.COLORS.COMIC_CYAN};
  color: ${({ theme }) => theme.COLORS.COMIC_ON_LIGHT};

  font-family: ${({ theme }) => theme.FONTS.COMIC_BODY};
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;

  border: 2.5px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 2px 2px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
`

export const ExperienceDescriptionList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-left: 18px;

  li {
    font-family: ${({ theme }) => theme.FONTS.COMIC_BODY};
    font-size: 14px;
    font-weight: 700;
    line-height: 1.5;
    color: ${({ theme }) => theme.COLORS.COMIC_INK};

    &::marker {
      color: ${({ theme }) => theme.COLORS.COMIC_CYAN};
    }
  }
`
