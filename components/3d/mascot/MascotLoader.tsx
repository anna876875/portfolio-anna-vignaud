'use client'
import dynamic from 'next/dynamic'
import type { Expression } from './types'

const MascotDynamic = dynamic(() => import('./Mascot'), {
  ssr: false,
  loading: () => <div style={{ display: 'inline-block', width: 220, height: 220 }} />,
})

interface Props {
  size?: number
  force?: Expression
}

export default function MascotLoader({ size, force }: Props) {
  return <MascotDynamic size={size} force={force} />
}
