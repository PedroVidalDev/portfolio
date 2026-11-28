import { memo, useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

import { createCodeScreenTexture } from '../textures'

interface DeskAndMonitorsProps {
  isActive: boolean
  isPortrait: boolean
  onFocusStation: () => void
}

export const DeskAndMonitors = memo(
  ({ isActive, isPortrait, onFocusStation }: DeskAndMonitorsProps) => {
    const steam1Ref = useRef<THREE.Mesh>(null)
    const steam2Ref = useRef<THREE.Mesh>(null)
    const keyPulseRef = useRef<THREE.MeshStandardMaterial>(null)

    const leftScreen = useMemo(() => createCodeScreenTexture('left'), [])
    const rightScreen = useMemo(() => createCodeScreenTexture('right'), [])

    useEffect(() => {
      return () => {
        leftScreen.texture.dispose()
        rightScreen.texture.dispose()
      }
    }, [leftScreen, rightScreen])

    useFrame(({ clock }) => {
      const t = clock.getElapsedTime()
      leftScreen.update(t)
      rightScreen.update(t)

      if (keyPulseRef.current) {
        keyPulseRef.current.emissiveIntensity = 1.4 + Math.sin(t * 9) * 0.45
      }

      if (steam1Ref.current) {
        const cycle = (t * 0.45) % 1
        steam1Ref.current.position.y = 0.14 + cycle * 0.16
        steam1Ref.current.position.x = Math.sin(t * 2.2) * 0.015
        ;(steam1Ref.current.material as THREE.MeshBasicMaterial).opacity =
          Math.sin(cycle * Math.PI) * 0.35
      }
      if (steam2Ref.current) {
        const cycle = (t * 0.45 + 0.5) % 1
        steam2Ref.current.position.y = 0.14 + cycle * 0.16
        steam2Ref.current.position.x = Math.cos(t * 2.1) * 0.015
        ;(steam2Ref.current.material as THREE.MeshBasicMaterial).opacity =
          Math.sin(cycle * Math.PI) * 0.3
      }
    })

    return (
      <group position={[-0.35, 0, -2.25]}>
        {/* === DESK STRUCTURE === */}
        {/* Tabletop */}
        <mesh position={[0, 0.85, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.4, 0.07, 1.18]} />
          <meshStandardMaterial
            color='#151126'
            roughness={0.48}
            metalness={0.22}
          />
        </mesh>

        {/* Rear desk purple neon strip */}
        <mesh position={[0, 0.85, -0.6]}>
          <boxGeometry args={[3.32, 0.035, 0.025]} />
          <meshStandardMaterial
            color='#e5c8ff'
            emissive='#9c4dff'
            emissiveIntensity={2.4}
            toneMapped={false}
          />
        </mesh>

        {/* Metallic Desk Legs */}
        {[
          [-1.55, -0.45],
          [-1.55, 0.45],
          [1.55, -0.45],
          [1.55, 0.45],
        ].map(([lx, lz], i) => (
          <mesh key={i} position={[lx, 0.41, lz]}>
            <boxGeometry args={[0.07, 0.82, 0.07]} />
            <meshStandardMaterial
              color='#100d1c'
              metalness={0.65}
              roughness={0.35}
            />
          </mesh>
        ))}
        {/* Cross support bar */}
        <mesh position={[0, 0.25, -0.45]}>
          <boxGeometry args={[3.05, 0.05, 0.05]} />
          <meshStandardMaterial
            color='#100d1c'
            metalness={0.65}
            roughness={0.35}
          />
        </mesh>

        {/* PC Tower on right floor under desk with glowing fans */}
        <group position={[1.28, 0.34, -0.15]}>
          <mesh castShadow>
            <boxGeometry args={[0.3, 0.62, 0.56]} />
            <meshStandardMaterial
              color='#0f0c1d'
              roughness={0.35}
              metalness={0.5}
            />
          </mesh>
          {/* Front RGB Fans */}
          {[0.14, -0.02, -0.18].map((fy, idx) => (
            <mesh key={idx} position={[0, fy, 0.285]}>
              <torusGeometry args={[0.062, 0.012, 8, 20]} />
              <meshStandardMaterial
                color='#e8dbff'
                emissive={idx === 1 ? '#ff7a1a' : '#8d4dff'}
                emissiveIntensity={2.2}
                toneMapped={false}
              />
            </mesh>
          ))}
        </group>

        {/* === DESK ACCESSORIES (MATCHING profile.png!) === */}
        {/* Giant RGB Mousepad */}
        <group position={[0.45, 0.892, 0.14]}>
          <mesh>
            <boxGeometry args={[1.38, 0.01, 0.52]} />
            <meshStandardMaterial color='#100c1e' roughness={0.9} />
          </mesh>
          {/* Glowing neon rim around mousepad */}
          <mesh position={[0, 0.002, 0.262]}>
            <boxGeometry args={[1.39, 0.009, 0.01]} />
            <meshStandardMaterial
              color='#dfbfff'
              emissive='#9b4dff'
              emissiveIntensity={2.0}
              toneMapped={false}
            />
          </mesh>
        </group>

        {/* Mechanical Keyboard with purple backlight */}
        <group position={[0.34, 0.912, 0.18]} rotation={[0.06, -0.08, 0]}>
          <mesh>
            <boxGeometry args={[0.52, 0.028, 0.19]} />
            <meshStandardMaterial color='#141024' roughness={0.5} />
          </mesh>
          {/* Glowing keycap rows */}
          <mesh position={[0, 0.016, 0]}>
            <boxGeometry args={[0.48, 0.01, 0.15]} />
            <meshStandardMaterial
              ref={keyPulseRef}
              color='#2b184f'
              emissive='#9c5cff'
              emissiveIntensity={1.6}
            />
          </mesh>
        </group>

        {/* Gaming Mouse */}
        <group position={[0.84, 0.91, 0.18]}>
          <mesh>
            <capsuleGeometry args={[0.036, 0.055, 6, 12]} />
            <meshStandardMaterial color='#141024' roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.02, -0.015]}>
            <boxGeometry args={[0.012, 0.014, 0.025]} />
            <meshStandardMaterial
              color='#e4c7ff'
              emissive='#a64dff'
              emissiveIntensity={2.2}
              toneMapped={false}
            />
          </mesh>
        </group>

        {/* Gamepad / Xbox Controller on left side of desk (from profile.png!) */}
        <group position={[-0.78, 0.91, 0.32]} rotation={[0, 0.42, 0]}>
          <mesh>
            <boxGeometry args={[0.2, 0.045, 0.12]} />
            <meshStandardMaterial color='#171326' roughness={0.45} />
          </mesh>
          <mesh position={[-0.085, -0.01, 0.05]} rotation={[0.2, 0.3, 0]}>
            <capsuleGeometry args={[0.028, 0.06, 6, 10]} />
            <meshStandardMaterial color='#171326' roughness={0.45} />
          </mesh>
          <mesh position={[0.085, -0.01, 0.05]} rotation={[0.2, -0.3, 0]}>
            <capsuleGeometry args={[0.028, 0.06, 6, 10]} />
            <meshStandardMaterial color='#171326' roughness={0.45} />
          </mesh>
          {/* Glowing guide button */}
          <mesh position={[0, 0.025, -0.01]}>
            <cylinderGeometry args={[0.014, 0.014, 0.008, 12]} />
            <meshStandardMaterial
              color='#ffffff'
              emissive='#7b4dff'
              emissiveIntensity={2}
              toneMapped={false}
            />
          </mesh>
        </group>

        {/* Coffee Mug with animated steam */}
        <group position={[1.3, 0.945, 0.24]}>
          <mesh>
            <cylinderGeometry args={[0.05, 0.045, 0.12, 16]} />
            <meshStandardMaterial color='#ff7a1a' roughness={0.4} />
          </mesh>
          <mesh position={[0.055, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.032, 0.01, 8, 16, Math.PI]} />
            <meshStandardMaterial color='#ff7a1a' roughness={0.4} />
          </mesh>
          <mesh ref={steam1Ref} position={[0, 0.16, 0]}>
            <sphereGeometry args={[0.024, 8, 8]} />
            <meshBasicMaterial color='#e8dbff' transparent opacity={0.25} />
          </mesh>
          <mesh ref={steam2Ref} position={[0, 0.2, 0]}>
            <sphereGeometry args={[0.018, 8, 8]} />
            <meshBasicMaterial color='#e8dbff' transparent opacity={0.2} />
          </mesh>
        </group>

        {/* === TRIPLE MONITOR SETUP === */}
        {/* 1. CENTER MAIN MONITOR (rotates into a vertical dev monitor in portrait mobile!) */}
        <group
          position={[-0.2, isPortrait ? 1.68 : 1.52, -0.37]}
          onClick={(e) => {
            if (!isActive) {
              e.stopPropagation()
              onFocusStation()
            }
          }}
        >
          {/* Stand base & arm */}
          <mesh position={[0, isPortrait ? -0.78 : -0.62, -0.06]}>
            <boxGeometry args={[0.36, 0.025, 0.24]} />
            <meshStandardMaterial
              color='#110e1d'
              metalness={0.55}
              roughness={0.4}
            />
          </mesh>
          <mesh position={[0, isPortrait ? -0.42 : -0.34, -0.08]}>
            <boxGeometry args={[0.08, isPortrait ? 0.72 : 0.56, 0.06]} />
            <meshStandardMaterial
              color='#141024'
              metalness={0.55}
              roughness={0.4}
            />
          </mesh>

          {/* Monitor Outer Bezel */}
          <mesh castShadow>
            <boxGeometry
              args={[isPortrait ? 1.04 : 1.52, isPortrait ? 1.47 : 0.91, 0.05]}
            />
            <meshStandardMaterial
              color='#0e0a1b'
              roughness={0.35}
              metalness={0.45}
            />
          </mesh>

          {/* Subtle neon accent bar under center monitor */}
          <mesh position={[0, isPortrait ? -0.745 : -0.465, 0.025]}>
            <boxGeometry args={[0.52, 0.014, 0.014]} />
            <meshStandardMaterial
              color='#ffe0c4'
              emissive={isActive ? '#ff7a1a' : '#8c4dff'}
              emissiveIntensity={2.4}
              toneMapped={false}
            />
          </mesh>

          {/* Screen Backing */}
          <mesh position={[0, 0, 0.026]}>
            <planeGeometry
              args={[isPortrait ? 0.97 : 1.45, isPortrait ? 1.4 : 0.84]}
            />
            <meshStandardMaterial
              color='#090617'
              emissive='#24114c'
              emissiveIntensity={0.45}
            />
          </mesh>
        </group>

        {/* 2. LEFT ANGLED MONITOR (Animated Code + GitHub Stats) */}
        <group position={[-1.44, 1.5, -0.08]} rotation={[0, 0.44, 0]}>
          <mesh position={[0, -0.6, -0.05]}>
            <boxGeometry args={[0.28, 0.025, 0.2]} />
            <meshStandardMaterial color='#110e1d' metalness={0.55} />
          </mesh>
          <mesh position={[0, -0.32, -0.06]}>
            <boxGeometry args={[0.07, 0.54, 0.05]} />
            <meshStandardMaterial color='#141024' metalness={0.55} />
          </mesh>
          <mesh castShadow>
            <boxGeometry args={[1.08, 0.72, 0.045]} />
            <meshStandardMaterial
              color='#0e0a1b'
              roughness={0.35}
              metalness={0.45}
            />
          </mesh>
          <mesh position={[0, 0, 0.026]}>
            <planeGeometry args={[1.01, 0.65]} />
            <meshBasicMaterial map={leftScreen.texture} />
          </mesh>
        </group>

        {/* 3. RIGHT ANGLED MONITOR (Animated Terminal + Lo-Fi Visualizer) */}
        <group position={[1.05, 1.5, -0.08]} rotation={[0, -0.44, 0]}>
          <mesh position={[0, -0.6, -0.05]}>
            <boxGeometry args={[0.28, 0.025, 0.2]} />
            <meshStandardMaterial color='#110e1d' metalness={0.55} />
          </mesh>
          <mesh position={[0, -0.32, -0.06]}>
            <boxGeometry args={[0.07, 0.54, 0.05]} />
            <meshStandardMaterial color='#141024' metalness={0.55} />
          </mesh>
          <mesh castShadow>
            <boxGeometry args={[1.08, 0.72, 0.045]} />
            <meshStandardMaterial
              color='#0e0a1b'
              roughness={0.35}
              metalness={0.45}
            />
          </mesh>
          <mesh position={[0, 0, 0.026]}>
            <planeGeometry args={[1.01, 0.65]} />
            <meshBasicMaterial map={rightScreen.texture} />
          </mesh>
        </group>
      </group>
    )
  },
)
