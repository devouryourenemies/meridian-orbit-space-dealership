"use client"

import { EffectComposer, Bloom, Vignette, ChromaticAberration } from "@react-three/postprocessing"
import { BlendFunction } from "postprocessing"
import * as THREE from "three"

/** Post-processing chain: bloom + vignette + chromatic aberration for CRT feel */
export default function PostFX() {
  return (
    <EffectComposer multisampling={0}>
      {/* Bloom — makes gold emissive elements glow */}
      <Bloom
        intensity={0.7}
        luminanceThreshold={0.15}
        luminanceSmoothing={0.9}
        mipmapBlur
      />

      {/* Vignette — dark edges like a CRT monitor */}
      <Vignette
        offset={0.28}
        darkness={0.72}
        blendFunction={BlendFunction.NORMAL}
      />

      {/* Chromatic aberration — subtle color fringing at edges */}
      <ChromaticAberration
        offset={new THREE.Vector2(0.0008, 0.0008)}
        blendFunction={BlendFunction.NORMAL}
        radialModulation={true}
        modulationOffset={0.5}
      />
    </EffectComposer>
  )
}