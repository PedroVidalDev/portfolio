import { memo, useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface DogAndContactStationProps {
  isActive: boolean
  isPortrait: boolean
  onFocusStation: () => void
}

// Rich all-brown fur palette (subtle tonal variation for natural 3D depth)
const FUR_MAIN = '#7a4b2a'
const FUR_DARK = '#61391e'
const FUR_SOFT = '#8a5733'

export const DogAndContactStation = memo(
  ({ isActive, isPortrait, onFocusStation }: DogAndContactStationProps) => {
    const tailRef = useRef<THREE.Group>(null)
    const headRef = useRef<THREE.Group>(null)
    const leftEarRef = useRef<THREE.Group>(null)
    const rightEarRef = useRef<THREE.Group>(null)
    const chestRef = useRef<THREE.Group>(null)
    const leftEyeRef = useRef<THREE.Group>(null)
    const rightEyeRef = useRef<THREE.Group>(null)
    const tongueRef = useRef<THREE.Mesh>(null)

    const dogGeometries = useMemo(() => {
      const tailCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0, 0.09, -0.07),
        new THREE.Vector3(0, 0.21, -0.05),
        new THREE.Vector3(0, 0.27, 0.03),
      ])
      const tailGeo = new THREE.TubeGeometry(tailCurve, 24, 0.044, 16, false)

      const smileLeft = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, -0.042, 0.212),
        new THREE.Vector3(-0.025, -0.058, 0.2),
        new THREE.Vector3(-0.052, -0.048, 0.182),
      ])
      const smileRight = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, -0.042, 0.212),
        new THREE.Vector3(0.025, -0.058, 0.2),
        new THREE.Vector3(0.052, -0.048, 0.182),
      ])
      const smileLeftGeo = new THREE.TubeGeometry(
        smileLeft,
        12,
        0.005,
        8,
        false,
      )
      const smileRightGeo = new THREE.TubeGeometry(
        smileRight,
        12,
        0.005,
        8,
        false,
      )

      const bodyProfile = [
        new THREE.Vector2(0.0, 0.0),
        new THREE.Vector2(0.165, 0.02),
        new THREE.Vector2(0.185, 0.12),
        new THREE.Vector2(0.165, 0.25),
        new THREE.Vector2(0.145, 0.36),
        new THREE.Vector2(0.105, 0.42),
        new THREE.Vector2(0.0, 0.43),
      ]
      const bodyGeo = new THREE.LatheGeometry(bodyProfile, 32)

      return { tailGeo, smileLeftGeo, smileRightGeo, bodyGeo }
    }, [])

    useEffect(() => {
      return () => {
        dogGeometries.tailGeo.dispose()
        dogGeometries.smileLeftGeo.dispose()
        dogGeometries.smileRightGeo.dispose()
        dogGeometries.bodyGeo.dispose()
      }
    }, [dogGeometries])

    useFrame(({ clock }) => {
      const t = clock.getElapsedTime()

      const wagSpeed = isActive ? 10.5 : 5.2
      const wagAmp = isActive ? 0.48 : 0.24
      if (tailRef.current) {
        tailRef.current.rotation.z = Math.sin(t * wagSpeed) * wagAmp
        tailRef.current.rotation.y = Math.cos(t * wagSpeed) * wagAmp * 0.35
      }

      if (headRef.current) {
        headRef.current.rotation.z =
          Math.sin(t * 1.1) * (isActive ? 0.13 : 0.05)
        headRef.current.rotation.y =
          Math.sin(t * 0.65) * 0.15 + (isActive ? 0.18 : 0)
        headRef.current.rotation.x = Math.sin(t * 1.6) * 0.035
      }

      if (leftEarRef.current) {
        leftEarRef.current.rotation.z = 0.24 + Math.sin(t * 2.2) * 0.05
      }
      if (rightEarRef.current) {
        rightEarRef.current.rotation.z = -0.24 - Math.cos(t * 1.9) * 0.05
      }

      if (chestRef.current) {
        const breath = 1 + Math.sin(t * 2.4) * 0.018
        chestRef.current.scale.set(breath, 1, breath)
      }

      if (tongueRef.current) {
        tongueRef.current.scale.y = 1 + Math.sin(t * 6.5) * 0.12
      }

      // Clean natural eye blink by squashing the eye group momentarily (no lid artifact!)
      const blinkCycle = (t + 1.5) % 4.1
      const blinkAmount =
        blinkCycle > 3.94 ? Math.sin(((blinkCycle - 3.94) / 0.16) * Math.PI) : 0
      const eyeScaleY = 1 - blinkAmount * 0.88
      if (leftEyeRef.current && rightEyeRef.current) {
        leftEyeRef.current.scale.y = eyeScaleY
        rightEyeRef.current.scale.y = eyeScaleY
      }
    })

    return (
      <group>
        {/* === FLOOR CONTACT HOLOGRAPHIC STATION === */}
        <group
          position={[isPortrait ? 1.55 : 1.28, isPortrait ? 1.02 : 0.72, 2.45]}
          rotation={[0, Math.PI, 0]}
          onClick={(e) => {
            if (!isActive) {
              e.stopPropagation()
              onFocusStation()
            }
          }}
        >
          <mesh position={[0, isPortrait ? -0.96 : -0.66, -0.06]}>
            <boxGeometry args={[isPortrait ? 0.96 : 1.25, 0.1, 0.38]} />
            <meshStandardMaterial
              color='#141024'
              metalness={0.5}
              roughness={0.45}
            />
          </mesh>
          <mesh position={[0, isPortrait ? -0.91 : -0.61, 0.13]}>
            <boxGeometry args={[isPortrait ? 0.84 : 1.1, 0.02, 0.02]} />
            <meshStandardMaterial
              color='#bdfbff'
              emissive='#33d1dc'
              emissiveIntensity={2.3}
              toneMapped={false}
            />
          </mesh>

          {[-0.36, 0.36].map((lx, idx) => (
            <mesh
              key={idx}
              position={[lx, isPortrait ? -0.66 : -0.45, -0.05]}
              rotation={[0.14, 0, 0]}
            >
              <boxGeometry args={[0.07, isPortrait ? 0.62 : 0.42, 0.07]} />
              <meshStandardMaterial
                color='#18122c'
                metalness={0.6}
                roughness={0.35}
              />
            </mesh>
          ))}

          <mesh castShadow>
            <boxGeometry
              args={[isPortrait ? 1.2 : 1.76, isPortrait ? 1.71 : 1.09, 0.05]}
            />
            <meshStandardMaterial
              color='#100c1f'
              roughness={0.35}
              metalness={0.45}
            />
          </mesh>

          <mesh position={[0, isPortrait ? 0.865 : 0.555, 0.01]}>
            <boxGeometry args={[isPortrait ? 1.02 : 1.55, 0.018, 0.02]} />
            <meshStandardMaterial
              color='#c9fbff'
              emissive={isActive ? '#33d1dc' : '#7b4dff'}
              emissiveIntensity={2.2}
              toneMapped={false}
            />
          </mesh>

          <mesh position={[0, 0, 0.027]}>
            <planeGeometry
              args={[isPortrait ? 1.13 : 1.69, isPortrait ? 1.64 : 1.02]}
            />
            <meshStandardMaterial color='#090717' roughness={0.3} />
          </mesh>
        </group>

        {/* === ALL-BROWN SMOOTH DOG ON THE FLOOR === */}
        <group
          position={isPortrait ? [2.04, 0, 1.52] : [2.46, 0, 2.22]}
          rotation={[0, Math.PI - 0.35, 0]}
          onClick={(e) => {
            if (!isActive) {
              e.stopPropagation()
              onFocusStation()
            }
          }}
        >
          {/* Plush Pet Bed */}
          <group position={[0, 0.04, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.055, 0]}>
              <torusGeometry args={[0.42, 0.09, 20, 36]} />
              <meshStandardMaterial color='#28184d' roughness={0.9} />
            </mesh>
            <mesh position={[0, 0.015, 0]}>
              <cylinderGeometry args={[0.38, 0.4, 0.08, 32]} />
              <meshStandardMaterial color='#3b246b' roughness={0.92} />
            </mesh>
          </group>

          {/* Dog Bone Toy */}
          <group position={[-0.48, 0.035, 0.32]} rotation={[0, 0.65, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.022, 0.022, 0.16, 16]} />
              <meshStandardMaterial color='#f2e9dc' roughness={0.65} />
            </mesh>
            {[-0.08, 0.08].map((bx, i) => (
              <group key={i} position={[bx, 0, 0]}>
                <mesh position={[0, 0, 0.02]}>
                  <sphereGeometry args={[0.028, 16, 16]} />
                  <meshStandardMaterial color='#f2e9dc' roughness={0.65} />
                </mesh>
                <mesh position={[0, 0, -0.02]}>
                  <sphereGeometry args={[0.028, 16, 16]} />
                  <meshStandardMaterial color='#f2e9dc' roughness={0.65} />
                </mesh>
              </group>
            ))}
          </group>

          {/* Water Bowl */}
          <group position={[0.46, 0.045, 0.32]}>
            <mesh>
              <cylinderGeometry args={[0.11, 0.13, 0.075, 28]} />
              <meshStandardMaterial color='#ff7a1a' roughness={0.4} />
            </mesh>
            <mesh position={[0, 0.028, 0]}>
              <cylinderGeometry args={[0.095, 0.095, 0.025, 28]} />
              <meshStandardMaterial
                color='#33d1dc'
                roughness={0.12}
                metalness={0.2}
              />
            </mesh>
          </group>

          {/* === HIGH-SMOOTHNESS ALL-BROWN DOG === */}
          <group position={[0, 0.085, 0]}>
            {/* Smooth Sculpted Body */}
            <group ref={chestRef}>
              <mesh
                geometry={dogGeometries.bodyGeo}
                position={[0, 0.0, -0.04]}
                rotation={[0.2, 0, 0]}
                castShadow
              >
                <meshStandardMaterial color={FUR_MAIN} roughness={0.84} />
              </mesh>
              {/* Full Soft Brown Chest */}
              <mesh position={[0, 0.23, 0.1]} scale={[0.96, 1.12, 0.8]}>
                <sphereGeometry args={[0.145, 28, 24]} />
                <meshStandardMaterial color={FUR_SOFT} roughness={0.86} />
              </mesh>
              {/* Rounded Haunches */}
              <mesh position={[0, 0.12, -0.11]} scale={[1.08, 0.92, 1.05]}>
                <sphereGeometry args={[0.155, 28, 24]} />
                <meshStandardMaterial color={FUR_DARK} roughness={0.86} />
              </mesh>
            </group>

            {/* Back Folded Legs + Brown Paws with Toes */}
            {[-0.145, 0.145].map((x, idx) => (
              <group key={`back-${idx}`} position={[x, 0.06, -0.05]}>
                <mesh position={[0, 0.05, -0.03]} scale={[0.85, 1.05, 1.15]}>
                  <sphereGeometry args={[0.092, 24, 20]} />
                  <meshStandardMaterial color={FUR_DARK} roughness={0.86} />
                </mesh>
                <group position={[0, -0.02, 0.085]}>
                  <mesh scale={[1.05, 0.65, 1.3]}>
                    <sphereGeometry args={[0.048, 20, 16]} />
                    <meshStandardMaterial color={FUR_MAIN} roughness={0.86} />
                  </mesh>
                  {[-0.022, 0, 0.022].map((tx, ti) => (
                    <mesh key={ti} position={[tx, -0.008, 0.052]}>
                      <sphereGeometry args={[0.017, 12, 12]} />
                      <meshStandardMaterial color={FUR_DARK} roughness={0.86} />
                    </mesh>
                  ))}
                </group>
              </group>
            ))}

            {/* Front Legs + Articulated Brown Paws */}
            {[-0.095, 0.095].map((x, idx) => (
              <group key={`front-${idx}`} position={[x, 0.16, 0.135]}>
                <mesh position={[0, -0.03, 0]}>
                  <capsuleGeometry args={[0.046, 0.18, 14, 24]} />
                  <meshStandardMaterial color={FUR_MAIN} roughness={0.84} />
                </mesh>
                <group position={[0, -0.13, 0.032]}>
                  <mesh scale={[1.05, 0.65, 1.25]}>
                    <sphereGeometry args={[0.048, 20, 16]} />
                    <meshStandardMaterial color={FUR_MAIN} roughness={0.86} />
                  </mesh>
                  {[-0.022, 0, 0.022].map((tx, ti) => (
                    <mesh key={ti} position={[tx, -0.008, 0.046]}>
                      <sphereGeometry args={[0.017, 12, 12]} />
                      <meshStandardMaterial color={FUR_DARK} roughness={0.86} />
                    </mesh>
                  ))}
                </group>
              </group>
            ))}

            {/* Fluffy Curved Brown Tail */}
            <group ref={tailRef} position={[0, 0.13, -0.22]}>
              <mesh geometry={dogGeometries.tailGeo} castShadow>
                <meshStandardMaterial color={FUR_MAIN} roughness={0.85} />
              </mesh>
              <mesh position={[0, 0.27, 0.03]}>
                <sphereGeometry args={[0.048, 20, 20]} />
                <meshStandardMaterial color={FUR_DARK} roughness={0.86} />
              </mesh>
            </group>

            {/* Neon Collar + Glowing Cyan Tag */}
            <group position={[0, 0.37, 0.06]} rotation={[0.24, 0, 0]}>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.125, 0.022, 16, 32]} />
                <meshStandardMaterial color='#7b4dff' roughness={0.35} />
              </mesh>
              <mesh position={[0, -0.03, 0.138]}>
                <cylinderGeometry args={[0.032, 0.032, 0.012, 24]} />
                <meshStandardMaterial
                  color='#d8fcff'
                  emissive='#33d1dc'
                  emissiveIntensity={2.1}
                  toneMapped={false}
                />
              </mesh>
            </group>

            {/* Smooth Expressive All-Brown Dog Head */}
            <group ref={headRef} position={[0, 0.5, 0.085]}>
              {/* Rounded Cranium */}
              <mesh scale={[1.05, 0.96, 1.02]} castShadow>
                <sphereGeometry args={[0.168, 32, 32]} />
                <meshStandardMaterial color={FUR_MAIN} roughness={0.84} />
              </mesh>

              {/* Soft Brown Cheeks */}
              <mesh
                position={[-0.092, -0.035, 0.082]}
                scale={[1.08, 0.88, 0.9]}
              >
                <sphereGeometry args={[0.08, 24, 20]} />
                <meshStandardMaterial color={FUR_SOFT} roughness={0.86} />
              </mesh>
              <mesh position={[0.092, -0.035, 0.082]} scale={[1.08, 0.88, 0.9]}>
                <sphereGeometry args={[0.08, 24, 20]} />
                <meshStandardMaterial color={FUR_SOFT} roughness={0.86} />
              </mesh>

              {/* Soft Rounded Brown Snout */}
              <mesh position={[0, -0.028, 0.155]} scale={[1.08, 0.82, 1.25]}>
                <sphereGeometry args={[0.072, 28, 24]} />
                <meshStandardMaterial color={FUR_SOFT} roughness={0.85} />
              </mesh>
              <mesh position={[0, 0.012, 0.155]} scale={[0.68, 0.48, 1.15]}>
                <sphereGeometry args={[0.056, 20, 16]} />
                <meshStandardMaterial color={FUR_MAIN} roughness={0.84} />
              </mesh>

              {/* Glossy Rounded Nose */}
              <mesh position={[0, -0.008, 0.232]} scale={[1.25, 0.88, 0.95]}>
                <sphereGeometry args={[0.028, 22, 22]} />
                <meshStandardMaterial
                  color='#110d17'
                  roughness={0.18}
                  metalness={0.28}
                />
              </mesh>

              {/* Happy Smile + Panting Tongue */}
              <mesh geometry={dogGeometries.smileLeftGeo}>
                <meshStandardMaterial color='#241510' roughness={0.6} />
              </mesh>
              <mesh geometry={dogGeometries.smileRightGeo}>
                <meshStandardMaterial color='#241510' roughness={0.6} />
              </mesh>
              <mesh
                ref={tongueRef}
                position={[0, -0.072, 0.198]}
                rotation={[0.38, 0, 0]}
                scale={[1.1, 1, 0.55]}
              >
                <capsuleGeometry args={[0.022, 0.032, 12, 18]} />
                <meshStandardMaterial color='#ff7096' roughness={0.45} />
              </mesh>

              {/* Clean Glossy Expressive Eyes (no weird lid/eyebrow bar!) */}
              {[-0.068, 0.068].map((ex, idx) => (
                <group
                  key={idx}
                  ref={idx === 0 ? leftEyeRef : rightEyeRef}
                  position={[ex, 0.038, 0.138]}
                >
                  <mesh>
                    <sphereGeometry args={[0.027, 24, 24]} />
                    <meshStandardMaterial color='#2b180e' roughness={0.14} />
                  </mesh>
                  <mesh position={[0, 0, 0.01]}>
                    <sphereGeometry args={[0.019, 20, 20]} />
                    <meshStandardMaterial color='#0c0811' roughness={0.08} />
                  </mesh>
                  {/* Dual white eye catchlights */}
                  <mesh position={[0.008, 0.008, 0.023]}>
                    <sphereGeometry args={[0.007, 12, 12]} />
                    <meshBasicMaterial color='#ffffff' />
                  </mesh>
                  <mesh position={[-0.006, -0.006, 0.024]}>
                    <sphereGeometry args={[0.0038, 10, 10]} />
                    <meshBasicMaterial color='#ffffff' />
                  </mesh>
                </group>
              ))}

              {/* Soft Rounded All-Brown Ears */}
              <group
                ref={leftEarRef}
                position={[-0.115, 0.14, -0.008]}
                rotation={[0.14, -0.22, 0.24]}
              >
                <mesh scale={[0.75, 1.35, 0.48]}>
                  <sphereGeometry args={[0.072, 24, 24]} />
                  <meshStandardMaterial color={FUR_DARK} roughness={0.86} />
                </mesh>
                <mesh position={[0, -0.01, 0.022]} scale={[0.5, 0.95, 0.24]}>
                  <sphereGeometry args={[0.062, 20, 18]} />
                  <meshStandardMaterial color={FUR_SOFT} roughness={0.88} />
                </mesh>
              </group>

              <group
                ref={rightEarRef}
                position={[0.115, 0.14, -0.008]}
                rotation={[0.14, 0.22, -0.24]}
              >
                <mesh scale={[0.75, 1.35, 0.48]}>
                  <sphereGeometry args={[0.072, 24, 24]} />
                  <meshStandardMaterial color={FUR_DARK} roughness={0.86} />
                </mesh>
                <mesh position={[0, -0.01, 0.022]} scale={[0.5, 0.95, 0.24]}>
                  <sphereGeometry args={[0.062, 20, 18]} />
                  <meshStandardMaterial color={FUR_SOFT} roughness={0.88} />
                </mesh>
              </group>
            </group>
          </group>
        </group>
      </group>
    )
  },
)
