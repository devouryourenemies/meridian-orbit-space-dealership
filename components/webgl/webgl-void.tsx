"use client"

import { Suspense } from "react"
import { Canvas } from "@react-three/fiber"
import ParticleField from "./particle-field"
import SigilRings from "./sigil-rings"
import CameraController from "./camera-controller"
import PostFX from "./post-fx"
import BossSprite from "./boss-sprite"

/** Detect WebGL availability */
function hasWebGL(): boolean {
  if (typeof window === "undefined") return false
  try {
    const canvas = document.createElement("canvas")
    return !!(
      canvas.getContext("webgl2") || canvas.getContext("webgl")
    )
  } catch {
    return false
  }
}

/** Detect prefers-reduced-motion */
function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

function BattleScene() {
  return (
    <>
      {/* Ambient fill — subtle gold */}
      <ambientLight intensity={0.12} color="#d4a92f" />

      {/* Directional key — warm top-down battle light */}
      <directionalLight
        position={[2, 4, 1]}
        intensity={0.35}
        color="#f0e1b8"
      />

      {/* Point light at center for bloom pickup */}
      <pointLight
        position={[0, 0, 1]}
        intensity={0.6}
        color="#d4a92f"
        distance={6}
        decay={2}
      />

      <BossSprite />
      <ParticleField />
      <SigilRings />
      <CameraController />
      <PostFX />
    </>
  )
}

/** Loading fallback — scrim with scanlines */
function CanvasLoader() {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "repeating-linear-gradient(to bottom, rgba(255,255,255,0.02) 0, rgba(255,255,255,0.02) 1px, transparent 1px, transparent 7px)",
        zIndex: 0,
      }}
      aria-hidden
    />
  )
}

/**
 * WebGLVoid — full-page atmospheric layer behind the DOM.
 * Now includes the BossSprite as a 3D billboard.
 * Gracefully degrades to scanline overlay when WebGL is unavailable
 * or when the user prefers reduced motion.
 */
export default function WebGLVoid() {
  // Skip WebGL entirely if unavailable or reduced-motion preferred
  if (!hasWebGL() || prefersReducedMotion()) {
    return <CanvasLoader />
  }

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
      aria-hidden
    >
      <Canvas
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={[1, 1.5]}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <BattleScene />
        </Suspense>
      </Canvas>
    </div>
  )
}