'use client'
import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import type { Expression } from './types'

interface MeshProps {
  gazeRef: React.MutableRefObject<{ x: number; y: number }>
  expression: Expression
  reducedMotion: boolean
}

function AvatarMesh({ gazeRef, expression, reducedMotion }: MeshProps) {
  const mesh = useRef<THREE.Mesh>(null!)
  const texture = useTexture('/mascot/avatar.png')

  useFrame(({ clock }) => {
    if (!mesh.current || reducedMotion) return
    const t = clock.getElapsedTime()
    const { x, y } = gazeRef.current

    let targetY: number
    let targetX: number

    if (expression === 'dizzy') {
      // Erratic oscillation
      targetY = Math.sin(t * 8.3) * 0.38
      targetX = Math.sin(t * 6.1 + 1.2) * 0.22
    } else if (expression === 'embarrassed') {
      // Look down, minimal horizontal
      targetY = x * 0.08
      targetX = 0.28
    } else if (expression === 'surprised') {
      // Slight recoil from cursor
      targetY = -x * 0.12
      targetX = -0.08
    } else {
      // curious / happy — full gaze tracking
      targetY = x * 0.26
      targetX = -y * 0.16
    }

    mesh.current.rotation.y += (targetY - mesh.current.rotation.y) * 0.07
    mesh.current.rotation.x += (targetX - mesh.current.rotation.x) * 0.07

    // Idle float (suppressed when dizzy)
    if (expression !== 'dizzy' && expression !== 'embarrassed') {
      mesh.current.position.y = Math.sin(t * 1.4) * 0.03
    }
  })

  return (
    <mesh ref={mesh}>
      <planeGeometry args={[1.35, 1.35]} />
      <meshBasicMaterial map={texture} />
    </mesh>
  )
}

interface AvatarSceneProps extends MeshProps {
  size: number
}

export function AvatarScene({ size, gazeRef, expression, reducedMotion }: AvatarSceneProps) {
  return (
    <Canvas
      style={{ width: size, height: size }}
      camera={{ position: [0, 0, 1.5], fov: 50 }}
      gl={{ antialias: true }}
    >
      <color attach="background" args={['#ffffff']} />
      <Suspense fallback={null}>
        <AvatarMesh gazeRef={gazeRef} expression={expression} reducedMotion={reducedMotion} />
      </Suspense>
    </Canvas>
  )
}
