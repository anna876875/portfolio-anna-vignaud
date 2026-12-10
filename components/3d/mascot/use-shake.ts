'use client'
import { useState, useEffect, useRef } from 'react'

const VELOCITY_THRESHOLD = 900 // px/s
const DIZZY_DURATION = 2200    // ms

export function useShake(): boolean {
  const [isDizzy, setIsDizzy] = useState(false)
  const last = useRef({ x: 0, y: 0, t: 0 })
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const now = Date.now()
      const dt = now - last.current.t
      if (dt < 16) return // skip frames < 16ms apart

      const dx = e.clientX - last.current.x
      const dy = e.clientY - last.current.y
      const velocity = Math.sqrt(dx * dx + dy * dy) / (dt / 1000)

      last.current = { x: e.clientX, y: e.clientY, t: now }

      if (velocity > VELOCITY_THRESHOLD) {
        setIsDizzy(true)
        if (timer.current) clearTimeout(timer.current)
        timer.current = setTimeout(() => setIsDizzy(false), DIZZY_DURATION)
      }
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])

  return isDizzy
}
