import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { createNightWindowTexture, createWoodFloorTexture } from '../textures'

export const RoomArchitecture = () => {
  const dustRef = useRef<THREE.Points>(null)
  const ledStripRef = useRef<THREE.MeshStandardMaterial>(null)

  const floorTexture = useMemo(() => createWoodFloorTexture(), [])
  const windowTexture = useMemo(() => createNightWindowTexture(), [])

  const dustPositions = useMemo(() => {
    const count = 90
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (((i * 37) % 100) / 100) * 8 - 4
      arr[i * 3 + 1] = (((i * 53) % 100) / 100) * 3.4 + 0.3
      arr[i * 3 + 2] = (((i * 71) % 100) / 100) * 6.5 - 3
    }
    return arr
  }, [])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (dustRef.current) {
      dustRef.current.rotation.y = t * 0.015
      dustRef.current.position.y = Math.sin(t * 0.35) * 0.06
    }
    if (ledStripRef.current) {
      ledStripRef.current.emissiveIntensity = 2.4 + Math.sin(t * 1.4) * 0.25
    }
  })

  return (
    <group>
      {/* Ambient & Atmospheric Lighting */}
      <ambientLight intensity={0.42} color='#8d72c9' />
      <hemisphereLight args={['#7b4dff', '#0b0819', 0.45]} />

      {/* Main purple shelf LED bounce */}
      <pointLight
        position={[-0.4, 2.55, -2.5]}
        intensity={4.2}
        distance={8.5}
        decay={1.8}
        color='#9a5bff'
      />

      {/* Desk/Monitor screen glow */}
      <pointLight
        position={[-0.45, 1.55, -1.85]}
        intensity={2.4}
        distance={5.5}
        decay={2}
        color='#b78cff'
      />

      {/* Whiteboard overhead warm/violet key light */}
      <pointLight
        position={[-2.9, 2.75, 0.05]}
        intensity={2.5}
        distance={5.5}
        decay={1.8}
        color='#c59cff'
      />

      {/* Cozy warm light at Dog & Contact floor corner */}
      <pointLight
        position={[1.85, 1.45, 1.55]}
        intensity={2.4}
        distance={5.2}
        decay={1.8}
        color='#ff9547'
      />

      {/* Window cool rim light */}
      <pointLight
        position={[2.55, 2.15, -2.4]}
        intensity={1.5}
        distance={5.5}
        decay={2}
        color='#53d6e8'
      />

      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial
          map={floorTexture}
          roughness={0.68}
          metalness={0.12}
        />
      </mesh>

      {/* Center Rug */}
      <group position={[0.4, 0.012, 0.7]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[4.4, 3.2]} />
          <meshStandardMaterial color='#17102c' roughness={0.95} />
        </mesh>
        {/* Subtle neon border on rug */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
          <ringGeometry args={[1.95, 2.0, 4]} />
          <meshBasicMaterial color='#7b4dff' transparent opacity={0.18} />
        </mesh>
      </group>

      {/* Back Wall (Behind Desk) */}
      <mesh position={[0, 2.4, -3.2]} receiveShadow>
        <planeGeometry args={[12, 5.2]} />
        <meshStandardMaterial color='#130d24' roughness={0.88} />
      </mesh>

      {/* Left Wall (Whiteboard Wall) */}
      <mesh
        position={[-4.2, 2.4, 0.8]}
        rotation={[0, Math.PI / 2, 0]}
        receiveShadow
      >
        <planeGeometry args={[10, 5.2]} />
        <meshStandardMaterial color='#110c21' roughness={0.88} />
      </mesh>

      {/* Right Wall */}
      <mesh
        position={[4.6, 2.4, 0.8]}
        rotation={[0, -Math.PI / 2, 0]}
        receiveShadow
      >
        <planeGeometry args={[10, 5.2]} />
        <meshStandardMaterial color='#100b1e' roughness={0.9} />
      </mesh>

      {/* Front Wall (Behind Contact/Dog Corner) */}
      <mesh position={[0, 2.4, 4.4]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[12, 5.2]} />
        <meshStandardMaterial color='#0e091b' roughness={0.92} />
      </mesh>

      {/* Ceiling */}
      <mesh position={[0, 4.7, 0.6]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial color='#090614' roughness={0.95} />
      </mesh>

      {/* Baseboards (Rodapés) */}
      <mesh position={[0, 0.07, -3.16]}>
        <boxGeometry args={[11.8, 0.14, 0.08]} />
        <meshStandardMaterial color='#0a0714' roughness={0.7} />
      </mesh>
      <mesh position={[-4.16, 0.07, 0.8]}>
        <boxGeometry args={[0.08, 0.14, 9.8]} />
        <meshStandardMaterial color='#0a0714' roughness={0.7} />
      </mesh>
      <mesh position={[4.56, 0.07, 0.8]}>
        <boxGeometry args={[0.08, 0.14, 9.8]} />
        <meshStandardMaterial color='#0a0714' roughness={0.7} />
      </mesh>

      {/* Floating Shelf with Purple Neon LED Strip (Inspired by profile.png!) */}
      <group position={[-0.5, 2.7, -2.92]}>
        {/* Shelf plank */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[3.4, 0.09, 0.44]} />
          <meshStandardMaterial color='#1c1532' roughness={0.55} />
        </mesh>

        {/* Glowing LED bar underneath the shelf */}
        <mesh position={[0, -0.055, 0.06]}>
          <boxGeometry args={[3.28, 0.032, 0.04]} />
          <meshStandardMaterial
            ref={ledStripRef}
            color='#e4c7ff'
            emissive='#a64dff'
            emissiveIntensity={2.5}
            toneMapped={false}
          />
        </mesh>

        {/* Books on shelf */}
        <group position={[-1.05, 0.19, 0]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.09, 0.3, 0.24]} />
            <meshStandardMaterial color='#5633b8' roughness={0.65} />
          </mesh>
          <mesh position={[0.1, -0.02, 0]}>
            <boxGeometry args={[0.08, 0.26, 0.24]} />
            <meshStandardMaterial color='#ff7a1a' roughness={0.65} />
          </mesh>
          <mesh position={[0.2, 0.01, 0]}>
            <boxGeometry args={[0.09, 0.32, 0.24]} />
            <meshStandardMaterial color='#22173d' roughness={0.65} />
          </mesh>
          <mesh position={[0.32, -0.03, 0]} rotation={[0, 0, -0.22]}>
            <boxGeometry args={[0.08, 0.24, 0.24]} />
            <meshStandardMaterial color='#33d1dc' roughness={0.65} />
          </mesh>
        </group>

        {/* Small Potted Plant on shelf */}
        <group position={[0.95, 0.13, 0.02]}>
          <mesh>
            <cylinderGeometry args={[0.1, 0.075, 0.16, 12]} />
            <meshStandardMaterial color='#2c214a' roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.14, 0]}>
            <dodecahedronGeometry args={[0.13, 0]} />
            <meshStandardMaterial color='#2b8a6b' roughness={0.8} />
          </mesh>
          <mesh position={[0.08, 0.1, 0.05]}>
            <dodecahedronGeometry args={[0.08, 0]} />
            <meshStandardMaterial color='#37ab84' roughness={0.8} />
          </mesh>
        </group>

        {/* Glowing Cube Decoration */}
        <mesh position={[-0.1, 0.14, 0]} rotation={[0.2, 0.5, 0]}>
          <boxGeometry args={[0.16, 0.16, 0.16]} />
          <meshStandardMaterial
            color='#7b4dff'
            emissive='#7b4dff'
            emissiveIntensity={0.8}
            roughness={0.25}
          />
        </mesh>
      </group>

      {/* Night Window on Back Wall Right (Inspired by profile.png!) */}
      <group position={[2.65, 2.15, -3.14]}>
        {/* Outer frame */}
        <mesh>
          <boxGeometry args={[1.85, 1.85, 0.12]} />
          <meshStandardMaterial color='#0c0819' roughness={0.6} />
        </mesh>
        {/* Night sky glass */}
        <mesh position={[0, 0, 0.04]}>
          <planeGeometry args={[1.66, 1.66]} />
          <meshBasicMaterial map={windowTexture} />
        </mesh>
        {/* Window cross mullions */}
        <mesh position={[0, 0, 0.065]}>
          <boxGeometry args={[0.06, 1.72, 0.04]} />
          <meshStandardMaterial color='#0f0b1f' roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.15, 0.065]}>
          <boxGeometry args={[1.72, 0.06, 0.04]} />
          <meshStandardMaterial color='#0f0b1f' roughness={0.5} />
        </mesh>
      </group>

      {/* Wall Acoustic Hex Panels on Back Left for Cyberpunk Dev Vibe */}
      {[
        [-3.15, 2.35],
        [-2.78, 2.58],
        [-2.78, 2.12],
        [-3.15, 1.89],
      ].map(([x, y], idx) => (
        <mesh key={idx} position={[x, y, -3.16]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.2, 0.2, 0.05, 6]} />
          <meshStandardMaterial
            color={idx === 1 ? '#291754' : '#181130'}
            emissive={idx === 1 ? '#7b4dff' : '#000000'}
            emissiveIntensity={idx === 1 ? 0.35 : 0}
            roughness={0.8}
          />
        </mesh>
      ))}

      {/* Back Corner Vertical LED Lamp */}
      <group position={[3.95, 1.15, -2.85]}>
        <mesh>
          <cylinderGeometry args={[0.03, 0.03, 2.3, 12]} />
          <meshStandardMaterial
            color='#b78cff'
            emissive='#7b4dff'
            emissiveIntensity={2.2}
            toneMapped={false}
          />
        </mesh>
        <mesh position={[0, -1.12, 0]}>
          <cylinderGeometry args={[0.18, 0.2, 0.06, 16]} />
          <meshStandardMaterial color='#130e24' roughness={0.5} />
        </mesh>
      </group>

      {/* Floating Ambient Dust Motes */}
      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute
            attach='attributes-position'
            args={[dustPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color='#c7a8ff'
          size={0.03}
          transparent
          opacity={0.45}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  )
}
