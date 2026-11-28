import { memo } from 'react'

interface WhiteboardStationProps {
  isActive: boolean
  isPortrait: boolean
  onFocusStation: () => void
}

export const WhiteboardStation = memo(
  ({ isActive, isPortrait, onFocusStation }: WhiteboardStationProps) => {
    const w = isPortrait ? 1.46 : 2.68
    const h = isPortrait ? 2.1 : 1.66
    const halfW = w / 2
    const halfH = h / 2

    return (
      <group
        position={[-4.12, 2.0, 0.05]}
        rotation={[0, Math.PI / 2 - 0.008, 0]}
        onClick={(e) => {
          if (!isActive) {
            e.stopPropagation()
            onFocusStation()
          }
        }}
      >
        {/* Back mount shadow plate */}
        <mesh position={[0, 0, -0.04]}>
          <boxGeometry args={[w + 0.14, h + 0.14, 0.04]} />
          <meshStandardMaterial
            color='#0c091a'
            roughness={0.65}
            metalness={0.35}
          />
        </mesh>

        {/* Main Dark Glass Whiteboard Surface */}
        <mesh position={[0, 0, -0.01]}>
          <boxGeometry args={[w, h, 0.025]} />
          <meshStandardMaterial
            color='#110d24'
            roughness={0.22}
            metalness={0.2}
          />
        </mesh>

        {/* Brushed Aluminum / Neon Rim Frame */}
        <mesh position={[0, halfH + 0.02, 0.015]}>
          <boxGeometry args={[w + 0.12, 0.06, 0.05]} />
          <meshStandardMaterial
            color='#22193d'
            metalness={0.6}
            roughness={0.3}
          />
        </mesh>
        <mesh position={[0, -(halfH + 0.02), 0.015]}>
          <boxGeometry args={[w + 0.12, 0.06, 0.05]} />
          <meshStandardMaterial
            color='#22193d'
            metalness={0.6}
            roughness={0.3}
          />
        </mesh>
        <mesh position={[-(halfW + 0.03), 0, 0.015]}>
          <boxGeometry args={[0.06, h + 0.1, 0.05]} />
          <meshStandardMaterial
            color='#22193d'
            metalness={0.6}
            roughness={0.3}
          />
        </mesh>
        <mesh position={[halfW + 0.03, 0, 0.015]}>
          <boxGeometry args={[0.06, h + 0.1, 0.05]} />
          <meshStandardMaterial
            color='#22193d'
            metalness={0.6}
            roughness={0.3}
          />
        </mesh>

        {/* Overhead LED Light Bar illuminating the whiteboard */}
        <mesh position={[0, halfH + 0.11, 0.14]}>
          <boxGeometry args={[w * 0.82, 0.04, 0.08]} />
          <meshStandardMaterial
            color='#17112b'
            roughness={0.4}
            metalness={0.5}
          />
        </mesh>
        <mesh position={[0, halfH + 0.085, 0.14]}>
          <boxGeometry args={[w * 0.76, 0.018, 0.035]} />
          <meshStandardMaterial
            color='#f2dcff'
            emissive={isActive ? '#ff7a1a' : '#9c5cff'}
            emissiveIntensity={isActive ? 2.6 : 1.9}
            toneMapped={false}
          />
        </mesh>

        {/* Marker Tray + Neon Markers + Eraser */}
        <mesh position={[0, -(halfH + 0.05), 0.09]}>
          <boxGeometry args={[w * 0.88, 0.03, 0.12]} />
          <meshStandardMaterial
            color='#1c1534'
            metalness={0.5}
            roughness={0.35}
          />
        </mesh>
        {[
          [-w * 0.28, '#ff7a1a'],
          [-w * 0.14, '#7b4dff'],
          [0, '#33d1dc'],
        ].map(([mx, col], idx) => (
          <mesh
            key={idx}
            position={[mx as number, -(halfH + 0.018), 0.1]}
            rotation={[0, 0, Math.PI / 2]}
          >
            <cylinderGeometry args={[0.014, 0.014, 0.14, 10]} />
            <meshStandardMaterial
              color={col as string}
              emissive={col as string}
              emissiveIntensity={0.45}
            />
          </mesh>
        ))}
        <mesh position={[w * 0.26, -(halfH + 0.01), 0.1]}>
          <boxGeometry args={[0.16, 0.045, 0.065]} />
          <meshStandardMaterial color='#2c214a' roughness={0.75} />
        </mesh>

        {/* Colorful Sticky Notes pinned around the right border */}
        {[
          [halfW + 0.2, halfH * 0.55, 0.08, '#ff7a1a'],
          [halfW + 0.22, halfH * 0.22, -0.1, '#7b4dff'],
          [halfW + 0.19, -halfH * 0.1, 0.05, '#33d1dc'],
        ].map(([px, py, rot, color], idx) => (
          <mesh
            key={idx}
            position={[px as number, py as number, 0.01]}
            rotation={[0, 0, rot as number]}
          >
            <boxGeometry args={[0.18, 0.18, 0.006]} />
            <meshStandardMaterial
              color={color as string}
              emissive={color as string}
              emissiveIntensity={0.22}
              roughness={0.8}
            />
          </mesh>
        ))}
      </group>
    )
  },
)
