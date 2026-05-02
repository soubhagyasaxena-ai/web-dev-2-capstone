import React, { useEffect, useRef } from 'react'

// Mini SVG sparkline — no external lib needed for simple lines
export default function Sparkline({ data = [], width = 80, height = 28, positive }) {
  const canvasRef = useRef()

  useEffect(() => {
    if (!data.length || !canvasRef.current) return
    const canvas = canvasRef.current
    const ctx    = canvas.getContext('2d')
    const dpr    = window.devicePixelRatio || 1

    canvas.width  = width  * dpr
    canvas.height = height * dpr
    ctx.scale(dpr, dpr)
    ctx.clearRect(0, 0, width, height)

    const values = data.map((d) => (typeof d === 'number' ? d : d.value))
    const min    = Math.min(...values)
    const max    = Math.max(...values)
    const range  = max - min || 1

    const pad    = 2
    const xStep  = (width - pad * 2) / (values.length - 1)
    const yScale = (height - pad * 2) / range

    const toX = (i) => pad + i * xStep
    const toY = (v) => height - pad - (v - min) * yScale

    ctx.beginPath()
    values.forEach((v, i) => {
      if (i === 0) ctx.moveTo(toX(i), toY(v))
      else ctx.lineTo(toX(i), toY(v))
    })

    ctx.strokeStyle = positive !== false ? '#00c47a' : '#ff4d4d'
    ctx.lineWidth   = 1.5
    ctx.lineJoin    = 'round'
    ctx.stroke()
  }, [data, width, height, positive])

  if (!data.length) return null

  return (
    <canvas
      ref={canvasRef}
      style={{ width, height, display: 'block' }}
    />
  )
}
