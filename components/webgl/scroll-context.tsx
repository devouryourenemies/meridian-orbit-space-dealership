"use client"

import { useRef, useCallback, useEffect, type ReactNode } from "react"

/**
 * ScrollStore — module-level store for scroll state.
 * 
 * React contexts can't cross the R3F <Canvas> boundary (separate reconciler).
 * So we use a shared ref that both DOM and R3F components read via getScrollState().
 * 
 * ScrollProvider writes RAF-throttled scroll data here,
 * and R3F components read it inside useFrame() loops.
 */

export interface ScrollState {
  /** Normalized scroll progress 0–1 (page top → bottom) */
  progress: number
  /** Raw scrollY in px */
  scrollY: number
  /** Viewport height in px */
  viewHeight: number
  /** Document scrollable height */
  scrollHeight: number
  /** Scroll direction: 1 = down, -1 = up, 0 = idle */
  direction: number
  /** Velocity magnitude (px/frame, smoothed) */
  velocity: number
}

const defaultState: ScrollState = {
  progress: 0,
  scrollY: 0,
  viewHeight: 0,
  scrollHeight: 1,
  direction: 0,
  velocity: 0,
}

// Module-level store — accessible from any component, any reconciler
const store = { current: defaultState }

/** Read current scroll state (use in useFrame or DOM effects) */
export function getScrollState(): ScrollState {
  return store.current
}

/**
 * ScrollProvider — drop once at the page root.
 * Listens to scroll/resize events and writes RAF-throttled data
 * to the module-level store. R3F components read via getScrollState()
 * inside useFrame().
 */
export function ScrollProvider({ children }: { children: ReactNode }) {
  const prevY = useRef(0)
  const smoothVel = useRef(0)

  useEffect(() => {
    const update = () => {
      const scrollY = window.scrollY
      const viewHeight = window.innerHeight
      const scrollHeight = document.documentElement.scrollHeight - viewHeight
      const progress = scrollHeight > 0 ? Math.min(scrollY / scrollHeight, 1) : 0
      const rawDelta = scrollY - prevY.current
      const direction = rawDelta > 0.5 ? 1 : rawDelta < -0.5 ? -1 : 0

      smoothVel.current = smoothVel.current * 0.85 + Math.abs(rawDelta) * 0.15
      prevY.current = scrollY

      store.current = {
        progress,
        scrollY,
        viewHeight,
        scrollHeight,
        direction,
        velocity: smoothVel.current,
      }
    }

    // Initial measurement
    update()

    // RAF-throttled scroll listener
    let raf: number | null = null
    const onScroll = () => {
      if (raf === null) {
        raf = requestAnimationFrame(() => {
          update()
          raf = null
        })
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", update, { passive: true })

    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", update)
      if (raf !== null) cancelAnimationFrame(raf)
    }
  }, [])

  return <>{children}</>
}