"use client"

import { useRef, useMemo } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { getScrollState } from "./scroll-context"

const PARTICLE_COUNT = 260

/** GPU-instanced particle field — golden dust drifting upward, scroll-reactive */
export default function ParticleField() {
  const meshRef = useRef<THREE.InstancedMesh>(null!)

  const { positions, speeds, phases, sizes } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3)
    const speeds = new Float32Array(PARTICLE_COUNT)
    const phases = new Float32Array(PARTICLE_COUNT)
    const sizes = new Float32Array(PARTICLE_COUNT)

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4
      speeds[i] = 0.08 + Math.random() * 0.18
      phases[i] = Math.random() * Math.PI * 2
      sizes[i] = 0.6 + Math.random() * 1.4
    }

    return { positions, speeds, phases, sizes }
  }, [])

  const dummy = useMemo(() => new THREE.Object3D(), [])

  const material = useMemo(() => {
    return new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      toneMapped: false,
      vertexColors: false,
      color: new THREE.Color("#d4a92f"),
    })
  }, [])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const mesh = meshRef.current
    if (!mesh) return

    const scroll = getScrollState()

    // Scroll reactivity: boost opacity and speed with scroll velocity
    const scrollBoost = 1.0 + scroll.velocity * 0.04
    material.opacity = Math.min(0.5 + scroll.velocity * 0.03, 0.85)

    // As user scrolls, spread particles wider (horizontal drift)
    const spreadFactor = 1.0 + scroll.progress * 0.6

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3
      const speed = speeds[i] * scrollBoost
      const phase = phases[i]

      // Drift upward with horizontal wobble
      let y = positions[i3 + 1] + ((t * speed) % 8)
      if (y > 4) y -= 8
      const x = positions[i3] + Math.sin(t * 0.3 + phase) * 0.15 * spreadFactor
      const z = positions[i3 + 2]

      dummy.position.set(x, y, z)

      // Pulsing opacity via scale
      const pulse = 0.7 + Math.sin(t * 1.2 + phase) * 0.3
      const scrollPulse = 1.0 + scroll.velocity * 0.02
      dummy.scale.setScalar(sizes[i] * pulse * scrollPulse * 0.04)

      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
    }
    mesh.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, PARTICLE_COUNT]} material={material}>
      <planeGeometry args={[1, 1]} />
    </instancedMesh>
  )
}