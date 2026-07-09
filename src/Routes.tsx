import { useEffect, useRef, useState } from 'react'
import styled from 'styled-components'

import { HomeSection } from 'pages/HomeSection'
import { ContactSection } from 'pages/ContactSection'
import { ProjectsSection } from 'pages/ProjectsSection'
import { ExperienceSection } from 'pages/ExperienceSection'
import {
  HeaderSection,
  type HeaderSectionId,
} from 'components/HeaderSection'
import { FooterSection } from 'components/FooterSection'

const PortfolioContainer = styled.main`
  display: flex;
  flex-direction: column;

  align-items: stretch;
  justify-content: flex-start;

  width: 100%;
  height: 100vh;

  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior-y: contain;
  scroll-padding-top: 104px;

  scroll-snap-type: y proximity;

  > * {
    flex-shrink: 0;
  }
`

export const AppRoutes = () => {
  const containerRef = useRef<HTMLElement>(null)
  const [currentSection, setCurrentSection] = useState<HeaderSectionId>('home')

  useEffect(() => {
    const root = containerRef.current

    if (!root) {
      return
    }

    const sections = ['home', 'experience', 'projects', 'contact']
      .map((sectionId) => document.getElementById(sectionId))
      .filter((section): section is HTMLElement => section !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((entryA, entryB) => entryB.intersectionRatio - entryA.intersectionRatio)

        const currentEntry = visibleEntries[0]

        if (currentEntry) {
          setCurrentSection(currentEntry.target.id as HeaderSectionId)
        }
      },
      {
        root,
        rootMargin: '-18% 0px -38% 0px',
        threshold: [0.2, 0.35, 0.5, 0.65],
      },
    )

    sections.forEach((section) => observer.observe(section))

    return () => {
      observer.disconnect()
    }
  }, [])

  const handleSectionNavigation = (sectionId: HeaderSectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  return (
    <PortfolioContainer ref={containerRef}>
      <HeaderSection
        currentSection={currentSection}
        onNavigate={handleSectionNavigation}
      />
      <HomeSection />
      <ExperienceSection />
      <ProjectsSection />
      <ContactSection />
      <FooterSection />
    </PortfolioContainer>
  )
}
