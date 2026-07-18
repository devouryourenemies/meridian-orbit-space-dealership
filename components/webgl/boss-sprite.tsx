"use client"

import { useRef, useMemo } from "react"
import { useFrame } from "@react-three/fiber"
import { useTexture } from "@react-three/drei"
import * as THREE from "three"
import { getScrollState } from "./scroll-context"

/**
 * BossSprite — 3D billboard that loads the boss avatar texture and
 * renders it as a floating plane inside the R3F scene.
 *
 * Features:
 * - Billboarding: always faces the camera
 * - Float animation: subtle vertical bob + rotation sway
 * - Edge glow: gold rim lit by scroll velocity
 * - Scroll fade: sprite dims as user scrolls past the hero section
 * - CRT scanline shimmer
 */

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`

const fragmentShader = /* glsl */ `
  uniform sampler2D uTexture;
  uniform float uTime;
  uniform float uEdgeGlow;
  uniform float uOpacity;

  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    vec4 tex = texture2D(uTexture, vUv);
    float alpha = tex.a;

    // Soft dissolve edge — make alpha edges slightly glow
    // (catches the transparent border of the PNG)
    float edgeAlpha = smoothstep(0.0, 0.3, alpha);

    // Edge glow — gold rim that intensifies with scroll velocity
    vec2 centered = vUv - 0.5;
    float edgeDist = length(centered) * 2.0;
    float edgeMask = smoothstep(0.55, 1.0, edgeDist) * edgeAlpha;
    vec3 edgeColor = vec3(0.83, 0.66, 0.18) * edgeMask * uEdgeGlow;

    // Composite: texture color + gold edge glow
    vec3 finalColor = tex.rgb + edgeColor;

    // Subtle CRT scanline shimmer
    float scanline = sin(vUv.y * 80.0 + uTime * 2.0) * 0.012 + 1.0;
    finalColor *= scanline;

    // Slight vignette on the sprite itself
    float spriteVignette = 1.0 - edgeDist * 0.15;
    finalColor *= spriteVignette;

    gl_FragColor = vec4(finalColor, edgeAlpha * uOpacity);
  }
`

export default function BossSprite() {
  const texture = useTexture("/vance-boss-sprite.png")
  const meshRef = useRef<THREE.Mesh>(null!)
  const groupRef = useRef<THREE.Group>(null!)

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTexture: { value: texture },
        uTime: { value: 0 },
        uEdgeGlow: { value: 0.5 },
        uOpacity: { value: 1.0 },
      },
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,      // don't occlude particles behind the sprite
      side: THREE.DoubleSide,
    })
  }, [texture])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const scroll = getScrollState()
    const group = groupRef.current
    const mesh = meshRef.current
    if (!group || !mesh) return

    // Float bob — gentle sinusoidal vertical motion
    group.position.y = Math.sin(t * 0.8) * 0.06

    // Very subtle rotational sway (like hovering in the void)
    group.rotation.z = Math.sin(t * 0.4) * 0.02
    group.rotation.x = Math.cos(t * 0.3) * 0.015

    // Billboard: always face camera
    mesh.quaternion.copy(state.camera.quaternion)

    // Scroll reactivity
    // Dim as user scrolls past hero (progress > 0.15)
    const heroFade = 1.0 - Math.min(scroll.progress / 0.3, 1.0) * 0.55
    material.uniforms.uOpacity.value += (heroFade - material.uniforms.uOpacity.value) * 0.08

    // Edge glow intensifies with scroll velocity (smoothed)
    const velGlow = Math.min(scroll.velocity * 0.08, 1.0)
    const targetEdge = 0.5 + velGlow * 0.7
    material.uniforms.uEdgeGlow.value += (targetEdge - material.uniforms.uEdgeGlow.value) * 0.1

    material.uniforms.uTime.value = t
  })

  return (
    <group ref={groupRef} position={[0, 0.15, 0]}>
      <mesh ref={meshRef} material={material}>
        <planeGeometry args={[2.0, 2.6]} />
      </mesh>
    </group>
  )
}