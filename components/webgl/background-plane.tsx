"use client"

import { useRef, useMemo } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

/**
 * Background distortion plane — renders the battle bg with subtle
 * parallax and UV distortion driven by time + mouse position.
 */
export default function BackgroundPlane() {
  const meshRef = useRef<THREE.Mesh>(null!)
  const mouse = useRef({ x: 0, y: 0 })

  const shaderMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uTexture: { value: new THREE.TextureLoader().load("/smt_battle_bg_v2_00001_.png") },
          uMouse: { value: new THREE.Vector2(0, 0) },
        },
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform float uTime;
          uniform sampler2D uTexture;
          uniform vec2 uMouse;
          varying vec2 vUv;

          void main() {
            // Subtle UV distortion — warps edges like a CRT
            vec2 uv = vUv;
            float dist = length(uv - 0.5);
            uv += (uv - 0.5) * sin(uTime * 0.4 + dist * 4.0) * 0.008;

            // Mouse-driven parallax offset
            uv += uMouse * 0.012;

            vec4 tex = texture2D(uTexture, uv);

            // Darken and tint to match the site's black/gold palette
            tex.rgb *= 0.38;
            tex.rgb = mix(tex.rgb, vec3(0.04, 0.03, 0.05), 0.62);

            gl_FragColor = tex;
          }
        `,
        transparent: false,
        depthWrite: true,
      }),
    [],
  )

  useFrame((state) => {
    shaderMat.uniforms.uTime.value = state.clock.elapsedTime
    // Smooth mouse interpolation
    const targetX = (state.pointer.x * 0.5)
    const targetY = (state.pointer.y * 0.5)
    shaderMat.uniforms.uMouse.value.x += (targetX - shaderMat.uniforms.uMouse.value.x) * 0.03
    shaderMat.uniforms.uMouse.value.y += (targetY - shaderMat.uniforms.uMouse.value.y) * 0.03
  })

  return (
    <mesh ref={meshRef} position={[0, 0, -3]} material={shaderMat}>
      <planeGeometry args={[12, 9]} />
    </mesh>
  )
}