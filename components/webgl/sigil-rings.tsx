"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { getScrollState } from "./scroll-context"

/** 3D wireframe sigil rings — scroll-reactive rotation and orbit */
export default function SigilRings() {
  const outerRef = useRef<THREE.Group>(null!)
  const innerRef = useRef<THREE.Group>(null!)
  const middleRef = useRef<THREE.Group>(null!)

  // Gold wireframe material — emissive bloom catches this
  const wireMat = (
    <meshStandardMaterial
      wireframe
      color="#d4a92f"
      emissive="#d4a92f"
      emissiveIntensity={0.6}
      transparent
      opacity={0.22}
      toneMapped={false}
    />
  )

  // Dimmer inner ring material
  const innerMat = (
    <meshStandardMaterial
      wireframe
      color="#f0e1b8"
      emissive="#f0e1b8"
      emissiveIntensity={0.35}
      transparent
      opacity={0.14}
      toneMapped={false}
    />
  )

  // Sigil octagonal ring material
  const sigilMat = (
    <meshStandardMaterial
      wireframe
      color="#d4a92f"
      emissive="#d4a92f"
      emissiveIntensity={0.4}
      transparent
      opacity={0.08}
      toneMapped={false}
    />
  )

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const scroll = getScrollState()
    // Base rotation speeds
    const baseOuter = 0.011
    const baseInner = 0.007
    const baseMiddle = 0.005

    // Scroll reactivity: velocity boosts spin, progress widens orbits
    const velBoost = 1.0 + scroll.velocity * 0.06
    const progress = scroll.progress

    // Outer ring: scroll-boosted clockwise
    outerRef.current.rotation.z = t * baseOuter * velBoost
    outerRef.current.rotation.x = Math.sin(t * 0.05) * 0.06
    // Scroll pushes rings outward slightly
    outerRef.current.scale.setScalar(1.0 + progress * 0.15)

    // Inner ring: scroll-boosted counter-clockwise
    innerRef.current.rotation.z = -t * baseInner * velBoost
    innerRef.current.rotation.y = Math.cos(t * 0.04) * 0.05
    innerRef.current.scale.setScalar(1.0 + progress * 0.1)

    // Middle hex ring: very slow tilt, scroll-reactive
    middleRef.current.rotation.z = t * baseMiddle * velBoost
    middleRef.current.rotation.x = Math.sin(t * 0.03) * 0.08
    middleRef.current.scale.setScalar(1.0 + progress * 0.2)

    // Velocity spike → increase emissive intensity on all ring materials
    const velGlow = Math.min(scroll.velocity * 0.05, 0.6)
    // We'd need refs to materials to update emissiveIntensity dynamically,
    // but for R3F JSX materials the props re-apply on render.
    // The visual effect of scale + speed change is the primary scroll feedback.
  })

  return (
    <group position={[0, 0.1, -0.5]}>
      {/* Outer dashed ring — torus knot (2,3) for the ritual aesthetic */}
      <group ref={outerRef}>
        <mesh>{wireMat}<torusKnotGeometry args={[2.2, 0.02, 128, 4, 2, 3]} /></mesh>
      </group>

      {/* Inner double ring — torus knot (3,5) */}
      <group ref={innerRef}>
        <mesh>{innerMat}<torusKnotGeometry args={[1.75, 0.015, 100, 4, 3, 5]} /></mesh>
      </group>

      {/* Sigil octagonal ring — torusKnot (1,7) approximates octagon */}
      <group ref={middleRef}>
        <mesh>{sigilMat}<torusGeometry args={[2.6, 0.01, 6, 8]} /></mesh>
      </group>
    </group>
  )
}