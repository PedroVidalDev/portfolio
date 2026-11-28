import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Creates a tapered organic hair strand along a 3D spline (no faceted low-poly cones!)
const createHairStrandGeometry = (
  points: [number, number, number][],
  baseRadius: number,
  tipRadius = 0.004,
  tubularSegments = 18,
  radialSegments = 10,
) => {
  const curve = new THREE.CatmullRomCurve3(
    points.map((p) => new THREE.Vector3(p[0], p[1], p[2])),
  )
  const geo = new THREE.TubeGeometry(
    curve,
    tubularSegments,
    1,
    radialSegments,
    false,
  )

  const pos = geo.attributes.position
  const v = new THREE.Vector3()
  const c = new THREE.Vector3()

  for (let i = 0; i <= tubularSegments; i++) {
    const t = i / tubularSegments
    curve.getPointAt(t, c)
    // Smooth organic taper: fuller near root/mid, sleek tip
    const radius =
      baseRadius *
        Math.pow(1 - t, 0.72) *
        (0.85 + Math.sin(t * Math.PI) * 0.25) +
      tipRadius * t

    for (let j = 0; j <= radialSegments; j++) {
      const idx = i * (radialSegments + 1) + j
      v.fromBufferAttribute(pos, idx)
      v.sub(c).multiplyScalar(radius).add(c)
      pos.setXYZ(idx, v.x, v.y, v.z)
    }
  }

  geo.computeVertexNormals()
  return geo
}

// High-detail procedural dev character inspired by src/assets/profile.png
export const DevCharacter = () => {
  const headGroupRef = useRef<THREE.Group>(null)
  const torsoGroupRef = useRef<THREE.Group>(null)
  const leftArmRef = useRef<THREE.Group>(null)
  const rightArmRef = useRef<THREE.Group>(null)
  const leftHandGroupRef = useRef<THREE.Group>(null)
  const rightHandGroupRef = useRef<THREE.Group>(null)
  const leftFingersRef = useRef<THREE.Group>(null)
  const leftEyelidRef = useRef<THREE.Mesh>(null)
  const rightEyelidRef = useRef<THREE.Mesh>(null)

  const geometries = useMemo(() => {
    // Smooth sculpted anime-style head (tapered chin + rounded cranium)
    const headProfile = [
      new THREE.Vector2(0.0, -0.155),
      new THREE.Vector2(0.045, -0.148),
      new THREE.Vector2(0.095, -0.115),
      new THREE.Vector2(0.135, -0.055),
      new THREE.Vector2(0.156, 0.02),
      new THREE.Vector2(0.16, 0.085),
      new THREE.Vector2(0.142, 0.14),
      new THREE.Vector2(0.095, 0.175),
      new THREE.Vector2(0.0, 0.188),
    ]
    const headGeo = new THREE.LatheGeometry(headProfile, 36)

    // Smooth sculpted hoodie torso with soft shoulders & hem
    const torsoProfile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.195, 0.01),
      new THREE.Vector2(0.205, 0.12),
      new THREE.Vector2(0.198, 0.28),
      new THREE.Vector2(0.222, 0.42),
      new THREE.Vector2(0.195, 0.49),
      new THREE.Vector2(0.11, 0.53),
      new THREE.Vector2(0.0, 0.53),
    ]
    const torsoGeo = new THREE.LatheGeometry(torsoProfile, 36)

    // Hoodie drawstrings
    const leftStringCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.055, 0.49, 0.145),
      new THREE.Vector3(-0.068, 0.39, 0.195),
      new THREE.Vector3(-0.058, 0.29, 0.202),
    ])
    const rightStringCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.055, 0.49, 0.145),
      new THREE.Vector3(0.068, 0.39, 0.195),
      new THREE.Vector3(0.062, 0.28, 0.202),
    ])
    const leftStringGeo = new THREE.TubeGeometry(
      leftStringCurve,
      16,
      0.007,
      8,
      false,
    )
    const rightStringGeo = new THREE.TubeGeometry(
      rightStringCurve,
      16,
      0.007,
      8,
      false,
    )

    // Headset cable hanging down left earcup
    const cableCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.185, 0.09, 0.0),
      new THREE.Vector3(-0.17, -0.02, 0.04),
      new THREE.Vector3(-0.14, -0.14, 0.09),
    ])
    const cableGeo = new THREE.TubeGeometry(cableCurve, 14, 0.0055, 8, false)

    // Layered smooth tousled brown hair strands matching profile.png
    const hairSpecs: Array<{
      pts: [number, number, number][]
      r: number
      shade: 'dark' | 'mid' | 'light'
    }> = [
      // Front messy bangs falling over forehead
      {
        pts: [
          [0.0, 0.18, 0.04],
          [-0.02, 0.15, 0.15],
          [-0.045, 0.06, 0.185],
        ],
        r: 0.036,
        shade: 'light',
      },
      {
        pts: [
          [0.02, 0.18, 0.04],
          [0.04, 0.14, 0.16],
          [0.02, 0.05, 0.188],
        ],
        r: 0.034,
        shade: 'mid',
      },
      {
        pts: [
          [-0.04, 0.17, 0.03],
          [-0.09, 0.13, 0.145],
          [-0.11, 0.03, 0.165],
        ],
        r: 0.035,
        shade: 'mid',
      },
      {
        pts: [
          [0.05, 0.17, 0.03],
          [0.1, 0.13, 0.145],
          [0.115, 0.035, 0.16],
        ],
        r: 0.035,
        shade: 'light',
      },
      {
        pts: [
          [-0.08, 0.15, 0.02],
          [-0.145, 0.09, 0.11],
          [-0.155, -0.01, 0.125],
        ],
        r: 0.032,
        shade: 'dark',
      },
      {
        pts: [
          [0.08, 0.15, 0.02],
          [0.145, 0.09, 0.11],
          [0.155, -0.01, 0.125],
        ],
        r: 0.032,
        shade: 'dark',
      },
      // Crown & tousled upper volume
      {
        pts: [
          [0.0, 0.16, 0.0],
          [-0.03, 0.225, 0.06],
          [-0.075, 0.235, 0.13],
        ],
        r: 0.038,
        shade: 'light',
      },
      {
        pts: [
          [0.01, 0.16, -0.01],
          [0.06, 0.225, 0.04],
          [0.11, 0.215, 0.11],
        ],
        r: 0.038,
        shade: 'mid',
      },
      {
        pts: [
          [-0.03, 0.15, -0.04],
          [-0.11, 0.205, -0.03],
          [-0.165, 0.185, 0.02],
        ],
        r: 0.036,
        shade: 'mid',
      },
      {
        pts: [
          [0.03, 0.15, -0.04],
          [0.11, 0.205, -0.03],
          [0.165, 0.185, 0.02],
        ],
        r: 0.036,
        shade: 'mid',
      },
      // Back & nape messy locks
      {
        pts: [
          [0.0, 0.14, -0.08],
          [0.0, 0.15, -0.18],
          [0.01, 0.07, -0.22],
        ],
        r: 0.042,
        shade: 'dark',
      },
      {
        pts: [
          [-0.05, 0.13, -0.08],
          [-0.1, 0.13, -0.165],
          [-0.13, 0.03, -0.195],
        ],
        r: 0.04,
        shade: 'dark',
      },
      {
        pts: [
          [0.05, 0.13, -0.08],
          [0.1, 0.13, -0.165],
          [0.13, 0.03, -0.195],
        ],
        r: 0.04,
        shade: 'dark',
      },
      {
        pts: [
          [-0.04, 0.04, -0.12],
          [-0.08, -0.03, -0.165],
          [-0.09, -0.11, -0.175],
        ],
        r: 0.034,
        shade: 'dark',
      },
      {
        pts: [
          [0.04, 0.04, -0.12],
          [0.08, -0.03, -0.165],
          [0.09, -0.11, -0.175],
        ],
        r: 0.034,
        shade: 'dark',
      },
      {
        pts: [
          [0.0, 0.03, -0.13],
          [0.0, -0.05, -0.175],
          [0.0, -0.13, -0.175],
        ],
        r: 0.035,
        shade: 'mid',
      },
    ]

    const hairStrands = hairSpecs.map((spec) => ({
      geo: createHairStrandGeometry(spec.pts, spec.r),
      shade: spec.shade,
    }))

    return {
      headGeo,
      torsoGeo,
      leftStringGeo,
      rightStringGeo,
      cableGeo,
      hairStrands,
    }
  }, [])

  useEffect(() => {
    return () => {
      geometries.headGeo.dispose()
      geometries.torsoGeo.dispose()
      geometries.leftStringGeo.dispose()
      geometries.rightStringGeo.dispose()
      geometries.cableGeo.dispose()
      geometries.hairStrands.forEach((h) => h.geo.dispose())
    }
  }, [geometries])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()

    // Smooth organic breathing
    if (torsoGroupRef.current) {
      torsoGroupRef.current.position.y = Math.sin(t * 1.9) * 0.009
      torsoGroupRef.current.rotation.x = 0.13 + Math.sin(t * 1.3) * 0.012
    }

    // Scanning between Spider-Man code, center projects, and deploy terminal
    if (headGroupRef.current) {
      headGroupRef.current.rotation.y = Math.sin(t * 0.55) * 0.18 + 0.16
      headGroupRef.current.rotation.x = 0.07 + Math.sin(t * 2.4) * 0.025
      headGroupRef.current.rotation.z = Math.sin(t * 1.2) * 0.02
    }

    // Periodic natural eye blink
    const blinkCycle = t % 4.2
    const blinkScale =
      blinkCycle > 4.02 ? Math.sin(((blinkCycle - 4.02) / 0.18) * Math.PI) : 0
    if (leftEyelidRef.current && rightEyelidRef.current) {
      leftEyelidRef.current.scale.y = 0.15 + blinkScale * 0.95
      rightEyelidRef.current.scale.y = 0.15 + blinkScale * 0.95
    }

    // Smooth typing motion on left arm & articulated fingers
    if (leftArmRef.current) {
      leftArmRef.current.rotation.x = -0.56 + Math.sin(t * 11.5) * 0.028
    }
    if (leftHandGroupRef.current) {
      leftHandGroupRef.current.position.y = -0.23 + Math.sin(t * 15) * 0.012
      leftHandGroupRef.current.position.x = 0.09 + Math.cos(t * 5.2) * 0.024
    }
    if (leftFingersRef.current) {
      leftFingersRef.current.children.forEach((finger, idx) => {
        finger.rotation.x = 0.25 + Math.sin(t * 18 + idx * 1.4) * 0.22
      })
    }

    // Smooth mouse glide on right arm
    if (rightArmRef.current) {
      rightArmRef.current.rotation.y = -0.14 + Math.sin(t * 1.6) * 0.055
    }
    if (rightHandGroupRef.current) {
      rightHandGroupRef.current.position.x = -0.06 + Math.sin(t * 1.6) * 0.022
      rightHandGroupRef.current.position.z = 0.45 + Math.cos(t * 1.1) * 0.016
    }
  })

  const hairColors = {
    dark: '#2f1c16',
    mid: '#3f261e',
    light: '#4d2f25',
  }

  return (
    <group position={[0.56, 0, -1.24]} rotation={[0, Math.PI + 0.28, 0]}>
      {/* === REFINED GAMING CHAIR === */}
      <group position={[0, 0, -0.14]}>
        <mesh position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.044, 0.05, 0.4, 24]} />
          <meshStandardMaterial
            color='#151224'
            metalness={0.65}
            roughness={0.3}
          />
        </mesh>
        {[0, 1, 2, 3, 4].map((i) => {
          const angle = (i * Math.PI * 2) / 5
          return (
            <group key={i} rotation={[0, angle, 0]}>
              <mesh
                position={[0, 0.065, 0.23]}
                rotation={[Math.PI / 2 + 0.1, 0, 0]}
              >
                <capsuleGeometry args={[0.024, 0.4, 8, 16]} />
                <meshStandardMaterial
                  color='#171326'
                  metalness={0.55}
                  roughness={0.35}
                />
              </mesh>
              <mesh position={[0, 0.03, 0.44]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.032, 0.032, 0.038, 18]} />
                <meshStandardMaterial color='#0c0a15' roughness={0.7} />
              </mesh>
            </group>
          )
        })}

        {/* Contoured Seat Cushion */}
        <mesh position={[0, 0.46, 0.06]} scale={[1.15, 0.34, 1.05]} castShadow>
          <sphereGeometry args={[0.28, 28, 20]} />
          <meshStandardMaterial color='#171329' roughness={0.58} />
        </mesh>
        {[-0.27, 0.27].map((bx, i) => (
          <mesh
            key={i}
            position={[bx, 0.5, 0.06]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <capsuleGeometry args={[0.045, 0.42, 10, 18]} />
            <meshStandardMaterial color='#4c26a8' roughness={0.5} />
          </mesh>
        ))}

        {/* Ergonomic Backrest */}
        <group position={[0, 0.96, -0.22]} rotation={[-0.12, 0, 0]}>
          <mesh scale={[1, 1.72, 0.26]} castShadow>
            <sphereGeometry args={[0.28, 28, 24]} />
            <meshStandardMaterial color='#161227' roughness={0.58} />
          </mesh>
          {/* Contoured Side Bolsters */}
          <mesh position={[-0.25, 0.02, 0.045]} rotation={[0, 0.28, 0.06]}>
            <capsuleGeometry args={[0.048, 0.72, 10, 18]} />
            <meshStandardMaterial color='#29194d' roughness={0.52} />
          </mesh>
          <mesh position={[0.25, 0.02, 0.045]} rotation={[0, -0.28, -0.06]}>
            <capsuleGeometry args={[0.048, 0.72, 10, 18]} />
            <meshStandardMaterial color='#29194d' roughness={0.52} />
          </mesh>
          {/* Soft Rounded Neck Pillow */}
          <mesh position={[0, 0.34, 0.08]} rotation={[0, 0, Math.PI / 2]}>
            <capsuleGeometry args={[0.056, 0.18, 12, 20]} />
            <meshStandardMaterial color='#231a3d' roughness={0.72} />
          </mesh>
        </group>

        {/* Armrests */}
        {[-0.33, 0.33].map((x, idx) => (
          <group key={idx} position={[x, 0.62, 0.06]}>
            <mesh position={[0, -0.07, 0]}>
              <cylinderGeometry args={[0.022, 0.025, 0.2, 14]} />
              <meshStandardMaterial color='#110e1c' metalness={0.55} />
            </mesh>
            <mesh position={[0, 0.04, 0.04]} rotation={[Math.PI / 2, 0, 0]}>
              <capsuleGeometry args={[0.032, 0.28, 8, 16]} />
              <meshStandardMaterial color='#1c1632' roughness={0.55} />
            </mesh>
          </group>
        ))}
      </group>

      {/* === SMOOTH DETAILED DEV CHARACTER === */}
      <group position={[0, 0.51, 0]}>
        {/* Legs & Sneakers */}
        {[-0.13, 0.13].map((x, i) => (
          <group key={i} position={[x, 0, 0.12]}>
            <mesh position={[0, 0.02, 0.18]} rotation={[Math.PI / 2, 0, 0]}>
              <capsuleGeometry args={[0.088, 0.28, 14, 24]} />
              <meshStandardMaterial color='#151428' roughness={0.82} />
            </mesh>
            <mesh position={[0, -0.2, 0.34]}>
              <capsuleGeometry args={[0.072, 0.3, 14, 24]} />
              <meshStandardMaterial color='#131224' roughness={0.82} />
            </mesh>
            {/* Rounded Sneaker */}
            <mesh position={[0, -0.42, 0.4]} rotation={[Math.PI / 2, 0, 0]}>
              <capsuleGeometry args={[0.052, 0.14, 10, 18]} />
              <meshStandardMaterial color='#251a48' roughness={0.55} />
            </mesh>
            <mesh position={[0, -0.455, 0.4]}>
              <boxGeometry args={[0.11, 0.022, 0.21]} />
              <meshStandardMaterial color='#e4dbff' roughness={0.6} />
            </mesh>
          </group>
        ))}

        {/* Torso + Detailed Hoodie */}
        <group ref={torsoGroupRef} position={[0, 0.0, 0]}>
          <mesh geometry={geometries.torsoGeo} castShadow>
            <meshStandardMaterial color='#18142b' roughness={0.78} />
          </mesh>

          {/* Soft shoulder caps */}
          {[-0.2, 0.2].map((sx, i) => (
            <mesh key={i} position={[sx, 0.41, 0.01]}>
              <sphereGeometry args={[0.088, 22, 22]} />
              <meshStandardMaterial color='#18142b' roughness={0.78} />
            </mesh>
          ))}

          {/* Front Kangaroo Pocket */}
          <mesh position={[0, 0.16, 0.165]} scale={[1.35, 0.72, 0.35]}>
            <sphereGeometry args={[0.11, 20, 16]} />
            <meshStandardMaterial color='#1d1834' roughness={0.82} />
          </mesh>

          {/* Hoodie Drawstrings */}
          <mesh geometry={geometries.leftStringGeo}>
            <meshStandardMaterial color='#b78cff' roughness={0.6} />
          </mesh>
          <mesh geometry={geometries.rightStringGeo}>
            <meshStandardMaterial color='#b78cff' roughness={0.6} />
          </mesh>

          {/* Relaxed Draped Hood on Back */}
          <mesh position={[0, 0.47, -0.14]} rotation={[0.45, 0, 0]}>
            <torusGeometry args={[0.135, 0.068, 18, 32]} />
            <meshStandardMaterial color='#1e1836' roughness={0.82} />
          </mesh>
          <mesh
            position={[0, 0.505, 0.02]}
            rotation={[Math.PI / 2 + 0.14, 0, 0]}
          >
            <torusGeometry args={[0.105, 0.036, 14, 28]} />
            <meshStandardMaterial color='#241c40' roughness={0.78} />
          </mesh>

          {/* Left Arm -> Articulated Typing Hand */}
          <group
            ref={leftArmRef}
            position={[-0.22, 0.41, 0.02]}
            rotation={[-0.56, 0.22, 0.12]}
          >
            <mesh position={[0, -0.13, 0.08]} rotation={[0.35, 0, 0]}>
              <capsuleGeometry args={[0.066, 0.2, 14, 22]} />
              <meshStandardMaterial color='#18142b' roughness={0.8} />
            </mesh>
            <mesh position={[0.04, -0.22, 0.29]} rotation={[1.45, 0, -0.25]}>
              <capsuleGeometry args={[0.056, 0.23, 14, 22]} />
              <meshStandardMaterial color='#1c1732' roughness={0.8} />
            </mesh>
            {/* Sleeve Cuff */}
            <mesh position={[0.075, -0.23, 0.405]} rotation={[1.45, 0, -0.25]}>
              <cylinderGeometry args={[0.048, 0.052, 0.04, 18]} />
              <meshStandardMaterial color='#271d45' roughness={0.75} />
            </mesh>
            {/* Hand with individual fingers */}
            <group ref={leftHandGroupRef} position={[0.09, -0.23, 0.45]}>
              <mesh scale={[1, 0.45, 1.15]}>
                <sphereGeometry args={[0.046, 18, 14]} />
                <meshStandardMaterial color='#ddb7a3' roughness={0.62} />
              </mesh>
              <group ref={leftFingersRef} position={[0, -0.005, 0.045]}>
                {[-0.028, -0.009, 0.01, 0.028].map((fx, fi) => (
                  <mesh
                    key={fi}
                    position={[fx, 0, 0.018]}
                    rotation={[Math.PI / 2, 0, 0]}
                  >
                    <capsuleGeometry args={[0.008, 0.034, 6, 10]} />
                    <meshStandardMaterial color='#ddb7a3' roughness={0.62} />
                  </mesh>
                ))}
              </group>
            </group>
          </group>

          {/* Right Arm -> Resting smoothly on Gaming Mouse */}
          <group
            ref={rightArmRef}
            position={[0.22, 0.41, 0.02]}
            rotation={[-0.55, -0.14, -0.12]}
          >
            <mesh position={[0, -0.13, 0.08]} rotation={[0.35, 0, 0]}>
              <capsuleGeometry args={[0.066, 0.2, 14, 22]} />
              <meshStandardMaterial color='#18142b' roughness={0.8} />
            </mesh>
            <mesh position={[-0.03, -0.22, 0.29]} rotation={[1.45, 0, 0.18]}>
              <capsuleGeometry args={[0.056, 0.23, 14, 22]} />
              <meshStandardMaterial color='#1c1732' roughness={0.8} />
            </mesh>
            <mesh position={[-0.052, -0.23, 0.405]} rotation={[1.45, 0, 0.18]}>
              <cylinderGeometry args={[0.048, 0.052, 0.04, 18]} />
              <meshStandardMaterial color='#271d45' roughness={0.75} />
            </mesh>
            <group ref={rightHandGroupRef} position={[-0.06, -0.23, 0.45]}>
              <mesh scale={[1, 0.48, 1.15]}>
                <sphereGeometry args={[0.046, 18, 14]} />
                <meshStandardMaterial color='#ddb7a3' roughness={0.62} />
              </mesh>
            </group>
          </group>

          {/* === HEAD + SCULPTED FACE + CURVED HAIR + PURPLE RING HEADSET === */}
          <group ref={headGroupRef} position={[0, 0.56, 0.03]}>
            {/* Neck */}
            <mesh position={[0, -0.015, 0]}>
              <cylinderGeometry args={[0.054, 0.064, 0.11, 24]} />
              <meshStandardMaterial color='#d3ab96' roughness={0.65} />
            </mesh>

            {/* Sculpted Head */}
            <mesh
              geometry={geometries.headGeo}
              position={[0, 0.135, 0.01]}
              scale={[1, 1, 1.04]}
              castShadow
            >
              <meshStandardMaterial color='#e1bba6' roughness={0.6} />
            </mesh>

            {/* Subtle Nose */}
            <mesh position={[0, 0.115, 0.168]} rotation={[0.3, 0, 0]}>
              <capsuleGeometry args={[0.012, 0.022, 8, 12]} />
              <meshStandardMaterial color='#d5ac96' roughness={0.6} />
            </mesh>

            {/* Expressive Anime-Styled Eyes (Iris + Pupil + Specular + Eyelids) */}
            {[-0.056, 0.056].map((ex, idx) => (
              <group key={idx} position={[ex, 0.145, 0.146]}>
                {/* Sclera */}
                <mesh scale={[1.15, 0.85, 0.5]}>
                  <sphereGeometry args={[0.024, 18, 18]} />
                  <meshStandardMaterial color='#f8f5ff' roughness={0.2} />
                </mesh>
                {/* Violet-lit Iris */}
                <mesh position={[0, -0.002, 0.01]} scale={[1, 1.05, 0.45]}>
                  <sphereGeometry args={[0.016, 18, 18]} />
                  <meshStandardMaterial
                    color='#3c1f6e'
                    emissive='#9c6bff'
                    emissiveIntensity={0.65}
                    roughness={0.18}
                  />
                </mesh>
                {/* Pupil */}
                <mesh position={[0, -0.002, 0.015]} scale={[1, 1, 0.35]}>
                  <sphereGeometry args={[0.009, 14, 14]} />
                  <meshBasicMaterial color='#0c0717' />
                </mesh>
                {/* Specular catchlight */}
                <mesh position={[0.006, 0.006, 0.018]}>
                  <sphereGeometry args={[0.004, 10, 10]} />
                  <meshBasicMaterial color='#ffffff' />
                </mesh>
                {/* Upper Eyelid (blinks) */}
                <mesh
                  ref={idx === 0 ? leftEyelidRef : rightEyelidRef}
                  position={[0, 0.014, 0.009]}
                  scale={[1.22, 0.15, 0.55]}
                >
                  <sphereGeometry args={[0.024, 16, 12]} />
                  <meshStandardMaterial color='#3a241c' roughness={0.7} />
                </mesh>
                {/* Eyebrow */}
                <mesh
                  position={[0, 0.036, 0.008]}
                  rotation={[0, 0, idx === 0 ? -0.14 : 0.14]}
                >
                  <capsuleGeometry args={[0.0065, 0.036, 6, 12]} />
                  <meshStandardMaterial color='#38221b' roughness={0.8} />
                </mesh>
              </group>
            ))}

            {/* Smooth Organic Hair Volume + Curved Flowing Strands */}
            <group position={[0, 0.145, 0.0]}>
              {/* Base scalp hair dome */}
              <mesh position={[0, 0.035, -0.015]} scale={[1.04, 1.0, 1.06]}>
                <sphereGeometry args={[0.165, 28, 28]} />
                <meshStandardMaterial color='#341f18' roughness={0.82} />
              </mesh>
              {/* Individual curved tapered hair locks */}
              {geometries.hairStrands.map((strand, idx) => (
                <mesh key={idx} geometry={strand.geo} castShadow>
                  <meshStandardMaterial
                    color={hairColors[strand.shade]}
                    roughness={0.78}
                  />
                </mesh>
              ))}
            </group>

            {/* Detailed Gamer Headset with Double Purple Neon LED Rings */}
            <group position={[0, 0.155, 0.005]}>
              {/* Padded headband */}
              <mesh position={[0, 0.015, 0]}>
                <torusGeometry args={[0.194, 0.022, 18, 40, Math.PI]} />
                <meshStandardMaterial
                  color='#161226'
                  roughness={0.35}
                  metalness={0.45}
                />
              </mesh>
              {/* Soft inner cushion on headband */}
              <mesh position={[0, 0.012, 0]}>
                <torusGeometry args={[0.178, 0.012, 12, 32, Math.PI * 0.72]} />
                <meshStandardMaterial color='#281b47' roughness={0.8} />
              </mesh>

              {/* Left & Right Earcups */}
              {[-0.192, 0.192].map((sideX, idx) => (
                <group
                  key={idx}
                  position={[sideX, -0.01, 0]}
                  rotation={[0, 0, Math.PI / 2]}
                >
                  {/* Soft plush ear pad */}
                  <mesh
                    position={[0, idx === 0 ? -0.022 : 0.022, 0]}
                    rotation={[Math.PI / 2, 0, 0]}
                  >
                    <torusGeometry args={[0.056, 0.022, 14, 28]} />
                    <meshStandardMaterial color='#211a36' roughness={0.85} />
                  </mesh>
                  {/* Outer shell */}
                  <mesh>
                    <cylinderGeometry args={[0.076, 0.082, 0.052, 32]} />
                    <meshStandardMaterial
                      color='#141023'
                      roughness={0.3}
                      metalness={0.55}
                    />
                  </mesh>
                  {/* Outer glowing neon purple ring */}
                  <mesh
                    position={[0, idx === 0 ? 0.028 : -0.028, 0]}
                    rotation={[Math.PI / 2, 0, 0]}
                  >
                    <torusGeometry args={[0.055, 0.0095, 14, 36]} />
                    <meshStandardMaterial
                      color='#f3dcff'
                      emissive='#b34dff'
                      emissiveIntensity={2.8}
                      toneMapped={false}
                    />
                  </mesh>
                </group>
              ))}

              {/* Headset Cable */}
              <mesh geometry={geometries.cableGeo}>
                <meshStandardMaterial color='#130f22' roughness={0.6} />
              </mesh>
            </group>
          </group>
        </group>
      </group>
    </group>
  )
}
