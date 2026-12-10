'use client'
import { useEffect, useRef } from 'react'

export function useGaze() {
  const gazeRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMouse = (e: MouseEvent) => {
      gazeRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      gazeRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0]
      if (!t) return
      gazeRef.current.x = (t.clientX / window.innerWidth) * 2 - 1
      gazeRef.current.y = -((t.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('mousemove', onMouse, { passive: true })
    window.addEventListener('touchmove', onTouch, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('touchmove', onTouch)
    }
  }, [])

  return gazeRef
}
