import { Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import styled from 'styled-components'

import type { HeaderSectionId } from 'components/HeaderSection'
import { useLanguageContext } from 'contexts/LanguageContext'

import { CameraRig } from './components/CameraRig'
import { DeskAndMonitors } from './components/DeskAndMonitors'
import { DevCharacter } from './components/DevCharacter'
import { DogAndContactStation } from './components/DogAndContactStation'
import { RoomArchitecture } from './components/RoomArchitecture'
import { SurfaceSync, type SurfaceDomRefs } from './components/SurfaceSync'
import { WhiteboardStation } from './components/WhiteboardStation'
import { FloorContactPanel } from './panels/FloorContactPanel'
import { HomeOverlay } from './panels/HomeOverlay'
import { MonitorProjectsPanel } from './panels/MonitorProjectsPanel'
import { WhiteboardExperiencePanel } from './panels/WhiteboardExperiencePanel'
import {
  getProgressForSection,
  getSectionFromProgress,
  SCENE_WAYPOINTS,
} from './waypoints'

const detectPortrait = () => {
  if (typeof window === 'undefined') return false
  return (
    window.innerWidth <= 860 || window.innerHeight > window.innerWidth * 1.05
  )
}

const StageRoot = styled.div`
  position: relative;
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
  background: #05030e;
  touch-action: none;
`

const CanvasViewport = styled.div`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  will-change: filter, transform;
  transform-origin: center center;
`

const SurfaceLayer = styled.div`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 15;
  pointer-events: none;
  overflow: hidden;
`

const SurfaceRootDiv = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  overflow: hidden;
  pointer-events: none;
`

const SurfaceOuterDiv = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  transform-style: preserve-3d;
  pointer-events: none;
`

const SurfaceInnerDiv = styled.div`
  position: absolute;
  pointer-events: none;
  backface-visibility: hidden;
  transform-style: flat;
  contain: layout style;

  & > * button:hover,
  & > * a:hover,
  & > * article:hover,
  & > * div:hover {
    transform: none !important;
    filter: none !important;
  }
`

const MotionBlurOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 25;
  pointer-events: none;
  opacity: 0;
  will-change: opacity, transform;
  background:
    radial-gradient(
      ellipse at center,
      transparent 48%,
      rgba(123, 77, 255, 0.22) 80%,
      rgba(6, 4, 18, 0.72) 100%
    ),
    repeating-linear-gradient(
      90deg,
      transparent 0px,
      transparent 38px,
      rgba(183, 140, 255, 0.045) 40px,
      transparent 44px
    );
  mix-blend-mode: screen;
`

const StationRail = styled.aside`
  position: fixed;
  right: 22px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 40;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 14px;

  @media (max-width: 900px) {
    right: 12px;
    top: auto;
    bottom: max(12px, env(safe-area-inset-bottom));
    transform: none;
    flex-direction: row;
    align-items: center;
    left: 12px;
    justify-content: space-around;
    background: rgba(8, 6, 20, 0.88);
    border: 1px solid rgba(183, 140, 255, 0.26);
    backdrop-filter: blur(12px);
    padding: 8px 10px;
    border-radius: 999px;
    gap: 4px;
  }
`

const RailTrack = styled.div`
  position: absolute;
  right: 5px;
  top: 10px;
  bottom: 10px;
  width: 2px;
  background: rgba(183, 140, 255, 0.18);
  border-radius: 999px;
  overflow: hidden;

  @media (max-width: 900px) {
    display: none;
  }
`

const RailProgressFill = styled.div`
  width: 100%;
  height: 0%;
  background: linear-gradient(180deg, #7b4dff 0%, #ff7a1a 60%, #33d1dc 100%);
  border-radius: 999px;
  will-change: height;
`

const RailItem = styled.button<{ $active: boolean; $accent: string }>`
  cursor: pointer;
  background: transparent;
  border: 0;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 4px 0;
  font-family: ${({ theme }) => theme.FONTS.PRIMARY};
  color: ${({ $active }) => ($active ? '#ffffff' : 'rgba(224, 214, 255, 0.5)')};
  transition: color 0.2s ease;

  &:hover {
    color: #ffffff;
  }

  .label {
    font-size: 11px;
    font-weight: ${({ $active }) => ($active ? 700 : 500)};
    letter-spacing: 0.04em;
    text-transform: uppercase;
    text-shadow: 0 2px 10px rgba(4, 3, 13, 0.9);
  }

  .dot {
    width: ${({ $active }) => ($active ? '12px' : '8px')};
    height: ${({ $active }) => ($active ? '12px' : '8px')};
    border-radius: 50%;
    margin-right: ${({ $active }) => ($active ? '0px' : '2px')};
    background: ${({ $active, $accent }) =>
      $active ? $accent : 'rgba(183, 140, 255, 0.45)'};
    box-shadow: ${({ $active, $accent }) =>
      $active ? `0 0 14px ${$accent}` : 'none'};
    transition: all 0.25s ease;
  }

  @media (max-width: 900px) {
    gap: 5px;
    padding: 4px 6px;

    .label {
      font-size: 9.5px;
      letter-spacing: 0.02em;
    }

    .dot {
      width: ${({ $active }) => ($active ? '9px' : '7px')};
      height: ${({ $active }) => ($active ? '9px' : '7px')};
      margin-right: 0;
    }
  }
`

interface PortfolioRoomSceneProps {
  currentSection: HeaderSectionId
  navigationTarget: { section: HeaderSectionId; nonce: number } | null
  onSectionChange: (section: HeaderSectionId) => void
}

const canElementScroll = (
  element: HTMLElement | null,
  deltaY: number,
): boolean => {
  let node: HTMLElement | null = element
  while (node && node !== document.body) {
    if (node.tagName === 'IFRAME') {
      return true
    }
    if (node.classList.contains('embedded-scrollable')) {
      const hasOverflow = node.scrollHeight > node.clientHeight + 2
      if (!hasOverflow) return false
      if (
        deltaY > 0 &&
        node.scrollTop + node.clientHeight < node.scrollHeight - 2
      ) {
        return true
      }
      if (deltaY < 0 && node.scrollTop > 2) {
        return true
      }
      return false
    }
    node = node.parentElement
  }
  return false
}

const isInsideInteractiveInput = (element: HTMLElement | null): boolean => {
  let node: HTMLElement | null = element
  while (node && node !== document.body) {
    if (['INPUT', 'TEXTAREA', 'SELECT', 'IFRAME'].includes(node.tagName)) {
      return true
    }
    node = node.parentElement
  }
  return false
}

export const PortfolioRoomScene = ({
  currentSection,
  navigationTarget,
  onSectionChange,
}: PortfolioRoomSceneProps) => {
  const { currentLang } = useLanguageContext()
  const lang = (currentLang === 'en' ? 'en' : 'pt') as 'en' | 'pt'

  const [isPortrait, setIsPortrait] = useState(detectPortrait)

  useEffect(() => {
    const onResize = () => setIsPortrait(detectPortrait())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const targetProgressRef = useRef(0)
  const currentProgressRef = useRef(0)
  const isMovingRef = useRef(false)
  const activeSectionRef = useRef<HeaderSectionId>(currentSection)
  const snapTimeoutRef = useRef<number | null>(null)
  const touchStartYRef = useRef<number | null>(null)

  const canvasViewportRef = useRef<HTMLDivElement>(null)
  const motionOverlayRef = useRef<HTMLDivElement>(null)
  const homeOverlayRef = useRef<HTMLElement>(null)
  const railFillRef = useRef<HTMLDivElement>(null)
  const lastMotionBlurRef = useRef('0')

  const surfaceRefsMap = useRef<
    Record<'experience' | 'projects' | 'contact', SurfaceDomRefs>
  >({
    experience: { root: null, outer: null, inner: null },
    projects: { root: null, outer: null, inner: null },
    contact: { root: null, outer: null, inner: null },
  })

  useEffect(() => {
    activeSectionRef.current = currentSection
  }, [currentSection])

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const scheduleGentleSnap = useCallback(() => {
    if (snapTimeoutRef.current) {
      window.clearTimeout(snapTimeoutRef.current)
    }
    snapTimeoutRef.current = window.setTimeout(() => {
      const target = targetProgressRef.current
      let closest = SCENE_WAYPOINTS[0]
      let minDist = Infinity
      for (const wp of SCENE_WAYPOINTS) {
        const d = Math.abs(wp.progress - target)
        if (d < minDist) {
          minDist = d
          closest = wp
        }
      }
      if (minDist < 0.14) {
        targetProgressRef.current = closest.progress
      }
    }, 320)
  }, [])

  const navigateToSection = useCallback((sectionId: HeaderSectionId) => {
    if (snapTimeoutRef.current) {
      window.clearTimeout(snapTimeoutRef.current)
    }
    targetProgressRef.current = getProgressForSection(sectionId)
  }, [])

  const focusExperience = useCallback(
    () => navigateToSection('experience'),
    [navigateToSection],
  )
  const focusProjects = useCallback(
    () => navigateToSection('projects'),
    [navigateToSection],
  )
  const focusContact = useCallback(
    () => navigateToSection('contact'),
    [navigateToSection],
  )

  useEffect(() => {
    if (!navigationTarget) return
    navigateToSection(navigationTarget.section)
  }, [navigationTarget, navigateToSection])

  useEffect(() => {
    const handleWheel = (event: WheelEvent) => {
      if (canElementScroll(event.target as HTMLElement | null, event.deltaY)) {
        return
      }
      event.preventDefault()

      const clampedDelta = Math.max(-130, Math.min(130, event.deltaY))
      const next = Math.max(
        0,
        Math.min(1, targetProgressRef.current + clampedDelta * 0.00056),
      )
      targetProgressRef.current = next
      scheduleGentleSnap()
    }

    const handleTouchStart = (event: TouchEvent) => {
      if (event.touches.length === 1) {
        touchStartYRef.current = event.touches[0].clientY
      }
    }

    const handleTouchMove = (event: TouchEvent) => {
      if (touchStartYRef.current === null || event.touches.length !== 1) return
      const target = event.target as HTMLElement | null
      if (isInsideInteractiveInput(target)) return

      const currentY = event.touches[0].clientY
      const deltaY = touchStartYRef.current - currentY
      touchStartYRef.current = currentY

      if (canElementScroll(target, deltaY)) {
        return
      }

      const next = Math.max(
        0,
        Math.min(1, targetProgressRef.current + deltaY * 0.0014),
      )
      targetProgressRef.current = next
      scheduleGentleSnap()
    }

    const handleTouchEnd = () => {
      touchStartYRef.current = null
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      const activeTag = (document.activeElement?.tagName ?? '').toUpperCase()
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(activeTag)) return

      const currentIdx = SCENE_WAYPOINTS.findIndex(
        (wp) => wp.id === getSectionFromProgress(targetProgressRef.current),
      )

      if (event.key === 'ArrowDown' || event.key === 'PageDown') {
        event.preventDefault()
        const nextIdx = Math.min(SCENE_WAYPOINTS.length - 1, currentIdx + 1)
        navigateToSection(SCENE_WAYPOINTS[nextIdx].id)
      } else if (event.key === 'ArrowUp' || event.key === 'PageUp') {
        event.preventDefault()
        const prevIdx = Math.max(0, currentIdx - 1)
        navigateToSection(SCENE_WAYPOINTS[prevIdx].id)
      }
    }

    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchmove', handleTouchMove, { passive: true })
    window.addEventListener('touchend', handleTouchEnd, { passive: true })
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('touchend', handleTouchEnd)
      window.removeEventListener('keydown', handleKeyDown)
      if (snapTimeoutRef.current) {
        window.clearTimeout(snapTimeoutRef.current)
      }
    }
  }, [navigateToSection, scheduleGentleSnap])

  const handleMotionUpdate = useCallback(
    (intensity: number, velocityX: number, progress: number) => {
      if (railFillRef.current) {
        railFillRef.current.style.height = `${(progress * 100).toFixed(2)}%`
      }

      if (homeOverlayRef.current) {
        const homeOpacity = Math.max(0, Math.min(1, 1 - progress / 0.14))
        homeOverlayRef.current.style.opacity = homeOpacity.toFixed(3)
        homeOverlayRef.current.style.transform = `translate3d(0, ${((1 - homeOpacity) * 24).toFixed(1)}px, 0)`
        homeOverlayRef.current.style.pointerEvents =
          homeOpacity > 0.2 && !isMovingRef.current ? 'auto' : 'none'
      }

      if (prefersReducedMotion) return

      const blurPx = intensity > 0.03 ? (intensity * 4.2).toFixed(2) : '0'
      if (canvasViewportRef.current && blurPx !== lastMotionBlurRef.current) {
        lastMotionBlurRef.current = blurPx
        if (blurPx === '0') {
          canvasViewportRef.current.style.filter = 'none'
          canvasViewportRef.current.style.transform = 'none'
        } else {
          const scale = (1 + intensity * 0.014).toFixed(4)
          canvasViewportRef.current.style.filter = `blur(${blurPx}px)`
          canvasViewportRef.current.style.transform = `scale(${scale})`
        }
      }

      if (motionOverlayRef.current) {
        const op = Math.min(0.65, intensity * 0.68)
        if (op <= 0.02) {
          if (motionOverlayRef.current.style.opacity !== '0') {
            motionOverlayRef.current.style.opacity = '0'
          }
        } else {
          motionOverlayRef.current.style.opacity = op.toFixed(3)
          motionOverlayRef.current.style.transform = `translate3d(${(-velocityX * 24).toFixed(1)}px, 0, 0) scale(${(1.03 + intensity * 0.035).toFixed(3)})`
        }
      }
    },
    [prefersReducedMotion],
  )

  return (
    <StageRoot>
      <CanvasViewport ref={canvasViewportRef}>
        <Canvas
          shadows
          dpr={[1, 1.75]}
          camera={{
            fov: isPortrait ? 52 : 46,
            near: 0.1,
            far: 40,
            position: [2.35, 1.98, 2.45],
          }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
          <color attach='background' args={['#060412']} />
          <fog attach='fog' args={['#070415', 7.5, 15.5]} />

          <Suspense fallback={null}>
            <CameraRig
              targetProgressRef={targetProgressRef}
              currentProgressRef={currentProgressRef}
              isMovingRef={isMovingRef}
              isPortrait={isPortrait}
              onMotionUpdate={handleMotionUpdate}
              onSectionReach={onSectionChange}
            />

            <SurfaceSync
              refsMap={surfaceRefsMap}
              activeSectionRef={activeSectionRef}
              isMovingRef={isMovingRef}
              isPortrait={isPortrait}
            />

            <RoomArchitecture />
            <DevCharacter />

            <WhiteboardStation
              isActive={currentSection === 'experience'}
              isPortrait={isPortrait}
              onFocusStation={focusExperience}
            />

            <DeskAndMonitors
              isActive={currentSection === 'projects'}
              isPortrait={isPortrait}
              onFocusStation={focusProjects}
            />

            <DogAndContactStation
              isActive={currentSection === 'contact'}
              isPortrait={isPortrait}
              onFocusStation={focusContact}
            />
          </Suspense>
        </Canvas>
      </CanvasViewport>

      {/* Embedded CSS3D surfaces on BOTH Desktop & Mobile — matching the 3D Whiteboard, Monitor & Dog Tablet! */}
      <SurfaceLayer>
        <SurfaceRootDiv
          ref={(el) => {
            surfaceRefsMap.current.experience.root = el
          }}
        >
          <SurfaceOuterDiv
            ref={(el) => {
              surfaceRefsMap.current.experience.outer = el
            }}
          >
            <SurfaceInnerDiv
              ref={(el) => {
                surfaceRefsMap.current.experience.inner = el
              }}
            >
              <WhiteboardExperiencePanel compact={isPortrait} />
            </SurfaceInnerDiv>
          </SurfaceOuterDiv>
        </SurfaceRootDiv>

        <SurfaceRootDiv
          ref={(el) => {
            surfaceRefsMap.current.projects.root = el
          }}
        >
          <SurfaceOuterDiv
            ref={(el) => {
              surfaceRefsMap.current.projects.outer = el
            }}
          >
            <SurfaceInnerDiv
              ref={(el) => {
                surfaceRefsMap.current.projects.inner = el
              }}
            >
              <MonitorProjectsPanel compact={isPortrait} />
            </SurfaceInnerDiv>
          </SurfaceOuterDiv>
        </SurfaceRootDiv>

        <SurfaceRootDiv
          ref={(el) => {
            surfaceRefsMap.current.contact.root = el
          }}
        >
          <SurfaceOuterDiv
            ref={(el) => {
              surfaceRefsMap.current.contact.outer = el
            }}
          >
            <SurfaceInnerDiv
              ref={(el) => {
                surfaceRefsMap.current.contact.inner = el
              }}
            >
              <FloorContactPanel compact={isPortrait} />
            </SurfaceInnerDiv>
          </SurfaceOuterDiv>
        </SurfaceRootDiv>
      </SurfaceLayer>

      <MotionBlurOverlay ref={motionOverlayRef} />

      <HomeOverlay overlayRef={homeOverlayRef} />

      <StationRail aria-label='Room camera waypoints'>
        <RailTrack>
          <RailProgressFill ref={railFillRef} />
        </RailTrack>
        {SCENE_WAYPOINTS.map((wp) => {
          const active = wp.id === currentSection
          return (
            <RailItem
              key={wp.id}
              type='button'
              $active={active}
              $accent={wp.accent}
              onClick={() => navigateToSection(wp.id)}
            >
              <span className='label'>{wp.label[lang]}</span>
              <span className='dot' />
            </RailItem>
          )
        })}
      </StationRail>
    </StageRoot>
  )
}
