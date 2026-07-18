"use client"

import { useRef, useEffect } from "react"
import { useFrame, useThree } from "@react-three/fiber"
import * as THREE from "three"
import { getScrollState } from "./scroll-context"

/** Smooth mouse-following parallax camera rig with scroll-driven dolly */
export default function CameraController({ intensity = 0.35 }: { intensity?: number }) {
  const { camera, gl } = useThree()
  const target = useRef(new THREE.Vector3())
  const mouse = useRef({ x: 0, y: 0 })
  const lerp = useRef(0.04)

  // Subscribe to pointer events on the canvas
  useEffect(() => {
    const el = gl.domElement

    const onMove = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    const onLeave = () => {
      mouse.current.x = 0
      mouse.current.y = 0
    }

    // Listen on window (not just canvas) so parallax works even when
    // pointer is over the DOM content layer
    window.addEventListener("pointermove", onMove)
    window.addEventListener("pointerleave", onLeave)
    return () => {
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerleave", onLeave)
    }
  }, [gl])

  useFrame(() => {
    const scroll = getScrollState()
    // Scroll-driven camera dolly:
    // - At scroll=0: camera at z=5 (default)
    // - As scroll increases: camera pulls back and up slightly
    const baseZ = 5
    const dollyZ = baseZ + scroll.progress * 1.5
    const dollyY = scroll.progress * 0.8

    // Mouse offsets (with reduced influence on scroll)
    const mouseInfluence = intensity * (1.0 - scroll.progress * 0.6)

    target.current.set(
      mouse.current.x * mouseInfluence,
      mouse.current.y * mouseInfluence * -1 + dollyY,
      dollyZ,
    )
    camera.position.lerp(target.current, lerp.current)
    camera.lookAt(0, dollyY * 0.3, 0)
  })

  return null
}