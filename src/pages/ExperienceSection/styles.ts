import styled from 'styled-components'

export const ExperienceContainer = styled.div`
  display: flex;
  flex-direction: row;

  width: 100%;
  min-height: 100vh;

  padding: 120px 10% 80px;
  gap: 64px;

  scroll-margin-top: 96px;
  scroll-snap-align: start;
  animation: fadeIn 0.5s ease-in-out;

  @media (max-width: 1000px) {
    flex-direction: column;
    height: unset;
    padding: 112px 10% 72px;
  }
`
