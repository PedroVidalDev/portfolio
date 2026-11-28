import { useCallback, useState } from 'react'
import styled from 'styled-components'

import { HeaderSection, type HeaderSectionId } from 'components/HeaderSection'
import { PortfolioRoomScene } from './scene/PortfolioRoomScene'

const PortfolioContainer = styled.main`
  position: relative;
  width: 100%;
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
`

export const AppRoutes = () => {
  const [currentSection, setCurrentSection] = useState<HeaderSectionId>('home')
  const [navigationTarget, setNavigationTarget] = useState<{
    section: HeaderSectionId
    nonce: number
  } | null>(null)

  const handleSectionNavigation = useCallback((sectionId: HeaderSectionId) => {
    setCurrentSection(sectionId)
    setNavigationTarget({
      section: sectionId,
      nonce: Date.now(),
    })
  }, [])

  return (
    <PortfolioContainer>
      <HeaderSection
        currentSection={currentSection}
        onNavigate={handleSectionNavigation}
      />
      <PortfolioRoomScene
        currentSection={currentSection}
        navigationTarget={navigationTarget}
        onSectionChange={setCurrentSection}
      />
    </PortfolioContainer>
  )
}
