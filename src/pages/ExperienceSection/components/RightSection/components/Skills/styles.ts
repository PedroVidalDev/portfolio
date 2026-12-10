import styled from 'styled-components'

export const SkillsItemsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 28px;
  width: 100%;
`

export const SkillsTopicContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

export const SkillTitle = styled.h4`
  width: fit-content;
  padding: 5px 14px;

  background: ${({ theme }) => theme.COLORS.COMIC_BADGE_BG};
  color: ${({ theme }) => theme.COLORS.COMIC_BADGE_TEXT};

  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: 22px;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  line-height: 1.1;

  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 4px 4px 0 ${({ theme }) => theme.COLORS.COMIC_PURPLE};
  transform: rotate(-0.8deg);
`

export const SkillsTopicItems = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 14px;
`

export const SkillItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;

  padding: 14px;

  background: ${({ theme }) => theme.COLORS.COMIC_PAPER};
  border: 3.5px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 4px 4px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};

  transition:
    transform 0.14s ease,
    box-shadow 0.14s ease,
    background-color 0.14s ease;

  &:hover {
    background: ${({ theme }) => theme.COLORS.COMIC_YELLOW_BRIGHT};
    transform: translate(-2px, -2px) rotate(-0.8deg);
    box-shadow: 6px 6px 0 ${({ theme }) => theme.COLORS.COMIC_SHADOW};
  }
`

export const SkillIconFrame = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  width: 52px;
  height: 52px;
  padding: 8px;

  background: ${({ theme }) => theme.COLORS.COMIC_BADGE_BG};
  border: 3px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
  box-shadow: 3px 3px 0 ${({ theme }) => theme.COLORS.COMIC_PURPLE};

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`

export const SkillMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
`

export const SkillType = styled.span`
  width: fit-content;
  padding: 1px 6px;

  background: ${({ theme }) => theme.COLORS.COMIC_CYAN};
  color: ${({ theme }) => theme.COLORS.COMIC_ON_LIGHT};

  font-family: ${({ theme }) => theme.FONTS.COMIC_BODY};
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;

  border: 2px solid ${({ theme }) => theme.COLORS.COMIC_BORDER};
`

export const SkillName = styled.strong`
  font-family: ${({ theme }) => theme.FONTS.COMIC_DISPLAY};
  font-size: 22px;
  letter-spacing: 0.04em;
  line-height: 1.05;
  color: ${({ theme }) => theme.COLORS.COMIC_INK};
  text-transform: uppercase;
`

export const SkillDescription = styled.p`
  font-family: ${({ theme }) => theme.FONTS.COMIC_BODY};
  font-size: 12px;
  font-weight: 700;
  line-height: 1.35;
  color: ${({ theme }) => theme.COLORS.COMIC_INK};
`
