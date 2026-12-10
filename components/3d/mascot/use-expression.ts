'use client'
import { useState, useEffect } from 'react'
import type { Expression } from './types'

interface Options {
  isDizzy: boolean
  force?: Expression
}

export function useExpression({ isDizzy, force }: Options): Expression {
  const [expr, setExpr] = useState<Expression>(force ?? 'curious')

  useEffect(() => {
    if (force) { setExpr(force); return }
    setExpr(isDizzy ? 'dizzy' : 'curious')
  }, [isDizzy, force])

  return expr
}
