import { Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'

import type { HeaderSectionId } from 'components/HeaderSection'
import { useLanguageContext } from 'contexts/LanguageContext'

import { CameraRig } from './components/CameraRig'
import { DeskAndMonitors } from './components/DeskAndMonitors'
import { DevCharacter } from './components/DevCharacter'
import { DogAndContactStation } from './components/DogAndContactStation'
import { FloorContactPanel } from './components/FloorContactPanel'
import { HomeOverlay } from './components/HomeOverlay'
import { MonitorProjectsPanel } from './components/MonitorProjectsPanel'
import { RoomArchitecture } from './components/RoomArchitecture'
import { SurfaceSync } from './components/SurfaceSync'
import type { SurfaceDomRefs } from './components/SurfaceSync/types'
import { WhiteboardExperiencePanel } from './components/WhiteboardExperiencePanel'
import { WhiteboardStation } from './components/WhiteboardStation'
import {
  CAMERA_INITIAL_POSITION,
  KEYBOARD_IGNORED_TAGS,
  SCENE_WAYPOINTS,
} from './consts'
import {
  canElementScroll,
  detectPortrait,
  getClosestWaypoint,
  getProgressForSection,
  getSectionFromProgress,
  isInsideInteractiveInput,
} from './helpers'
import {
  CanvasViewport,
  MotionBlurOverlay,
  RailItem,
  RailProgressFill,
  RailTrack,
  StageRoot,
  StationRail,
  SurfaceInnerDiv,
  SurfaceLayer,
  SurfaceOuterDiv,
  SurfaceRootDiv,
} from './styles'
import type { PortfolioRoomSceneProps, SurfaceId } from './types'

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

  const surfaceRefsMap = useRef<Record<SurfaceId, SurfaceDomRefs>>({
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
      const { waypoint, distance } = getClosestWaypoint(
        targetProgressRef.current,
      )
      if (distance < 0.14) {
        targetProgressRef.current = waypoint.progress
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
      if (KEYBOARD_IGNORED_TAGS.includes(activeTag)) return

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
            position: CAMERA_INITIAL_POSITION,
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
