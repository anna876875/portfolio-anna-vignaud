'use client'
import { useEffect, useState } from 'react'
import { AvatarScene } from './AvatarScene'
import { useGaze } from './use-gaze'
import { useShake } from './use-shake'
import { useExpression } from './use-expression'
import type { Expression } from './types'

interface MascotProps {
  size?: number
  force?: Expression
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])
  return reduced
}

export default function Mascot({ size = 280, force }: MascotProps) {
  const gazeRef = useGaze()
  const isDizzy = useShake()
  const expression = useExpression({ isDizzy, force })
  const reducedMotion = usePrefersReducedMotion()

  const isDizzyActive = expression === 'dizzy'
  const isEmbarrassed = expression === 'embarrassed'

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        overflow: 'hidden',
        position: 'relative',
        boxShadow: '0 12px 48px rgba(0,0,0,0.10), 0 2px 8px rgba(0,0,0,0.06)',
        flexShrink: 0,
        ...(isDizzyActive && !reducedMotion
          ? { filter: 'blur(0.6px) hue-rotate(12deg)', animation: 'mascot-shake 0.18s ease-in-out infinite alternate' }
          : {}),
      }}
      aria-hidden="true"
      role="presentation"
    >
      <AvatarScene
        size={size}
        gazeRef={gazeRef}
        expression={expression}
        reducedMotion={reducedMotion}
      />

      {/* Blush overlay — only on embarrassed */}
      {isEmbarrassed && (
        <div
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
          aria-hidden="true"
        >
          <div style={blushStyle('left', size)} />
          <div style={blushStyle('right', size)} />
        </div>
      )}
    </div>
  )
}

function blushStyle(side: 'left' | 'right', size: number): React.CSSProperties {
  return {
    position: 'absolute',
    top: '54%',
    ...(side === 'left' ? { left: '8%' } : { right: '8%' }),
    width: size * 0.21,
    height: size * 0.13,
    borderRadius: '50%',
    background: 'rgba(240, 80, 80, 0.20)',
    filter: `blur(${size * 0.04}px)`,
  }
}
