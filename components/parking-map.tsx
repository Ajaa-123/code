"use client"

import type React from "react"

import { useEffect, useState, useRef } from "react"
import { useRouter } from "next/navigation"

interface Zone {
  id: string
  name: string
  totalSpots: number
  availableSpots: number
  occupiedSpots: number
  x?: number
  y?: number
}

const getOccupancyColor = (available: number, total: number): string => {
  const occupancyRate = (available / total) * 100
  if (occupancyRate > 50) return "#22c55e"
  if (occupancyRate > 25) return "#eab308"
  return "#ef4444"
}

const getOccupancyLabel = (available: number, total: number): string => {
  const occupancyRate = (available / total) * 100
  if (occupancyRate > 50) return "Available"
  if (occupancyRate > 25) return "Limited"
  return "Full"
}

export default function ParkingMap({
  colleges,
  zones,
  selectedZone,
  setSelectedZone,
}: {
  colleges: any[]
  zones: Zone[]
  selectedZone: Zone | null
  setSelectedZone: (zone: Zone | null) => void
}) {
  const router = useRouter()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [hoveredZone, setHoveredZone] = useState<Zone | null>(null)
  const [scale, setScale] = useState(1)
  const [initializedZones, setInitializedZones] = useState<Zone[]>([])

  // Initialize zone positions on canvas
  useEffect(() => {
    const initialized = zones.map((zone, index) => {
      if (!zone.x || !zone.y) {
        const angle = (index / Math.max(zones.length, 1)) * Math.PI * 2
        const radius = 150
        return {
          ...zone,
          x: 300 + Math.cos(angle) * radius,
          y: 250 + Math.sin(angle) * radius,
        }
      }
      return zone
    })
    setInitializedZones(initialized)
  }, [zones])

  // Draw canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || initializedZones.length === 0) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width
    canvas.height = rect.height

    // Clear canvas with proper background color
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Draw grid background
    ctx.strokeStyle = "#e5e7eb"
    ctx.lineWidth = 1
    for (let i = 0; i < canvas.width; i += 40) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i, canvas.height)
      ctx.stroke()
    }
    for (let i = 0; i < canvas.height; i += 40) {
      ctx.beginPath()
      ctx.moveTo(0, i)
      ctx.lineTo(canvas.width, i)
      ctx.stroke()
    }

    // Draw zones
    initializedZones.forEach((zone) => {
      if (!zone || zone.x === undefined || zone.y === undefined) return

      const x = zone.x * scale
      const y = zone.y * scale
      const radius = 35
      const available = zone.availableSpots ?? 0
      const total = zone.totalSpots ?? 1

      // Draw zone circle
      const color = getOccupancyColor(available, total)
      ctx.fillStyle = color
      ctx.beginPath()
      ctx.arc(x, y, radius, 0, Math.PI * 2)
      ctx.fill()

      // Draw border
      if (selectedZone?.id === zone.id) {
        ctx.strokeStyle = "#3b82f6"
        ctx.lineWidth = 3
      } else if (hoveredZone?.id === zone.id) {
        ctx.strokeStyle = "#3b82f6"
        ctx.lineWidth = 2
      } else {
        ctx.strokeStyle = "#ffffff"
        ctx.lineWidth = 2
      }
      ctx.beginPath()
      ctx.arc(x, y, radius, 0, Math.PI * 2)
      ctx.stroke()

      // Draw text
      ctx.fillStyle = "#ffffff"
      ctx.font = "bold 18px system-ui"
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      ctx.fillText(String(available), x, y - 8)

      ctx.font = "12px system-ui"
      ctx.fillStyle = "rgba(255, 255, 255, 0.9)"
      ctx.fillText(`/ ${String(total)}`, x, y + 8)
    })
  }, [initializedZones, selectedZone, hoveredZone, scale])

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    // Check if clicked on any zone
    initializedZones.forEach((zone) => {
      if (!zone || zone.x === undefined || zone.y === undefined) return

      const zoneX = zone.x * scale
      const zoneY = zone.y * scale
      const radius = 35
      const distance = Math.sqrt((x - zoneX) ** 2 + (y - zoneY) ** 2)

      if (distance < radius) {
        setSelectedZone(zone)
      }
    })
  }

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    let foundZone = null
    initializedZones.forEach((zone) => {
      if (!zone || zone.x === undefined || zone.y === undefined) return

      const zoneX = zone.x * scale
      const zoneY = zone.y * scale
      const radius = 35
      const distance = Math.sqrt((x - zoneX) ** 2 + (y - zoneY) ** 2)

      if (distance < radius) {
        foundZone = zone
      }
    })

    setHoveredZone(foundZone)
    canvas.style.cursor = foundZone ? "pointer" : "default"
  }

  const handleBookNow = (zone: Zone) => {
    router.push("/bookings/new")
  }

  return (
    <div className="w-full h-full flex flex-col bg-background">
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        onMouseMove={handleCanvasMouseMove}
        onMouseLeave={() => setHoveredZone(null)}
        className="flex-1 cursor-default"
      />

      {/* Zone Details Card */}
      {selectedZone && (
        <div className="absolute bottom-4 left-4 bg-card border border-border rounded-lg p-4 shadow-lg max-w-sm w-full md:w-96">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="font-bold text-lg text-foreground">{selectedZone.name}</h3>
              <p className="text-sm text-muted-foreground">
                {selectedZone.availableSpots} of {selectedZone.totalSpots} spots available
              </p>
            </div>
            <button
              onClick={() => setSelectedZone(null)}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              ✕
            </button>
          </div>

          {/* Progress Bar */}
          <div className="mb-3 space-y-2">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Occupancy</span>
              <span className="font-medium">
                {Math.round((selectedZone.availableSpots / selectedZone.totalSpots) * 100)}%
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className="h-2 rounded-full transition-all"
                style={{
                  backgroundColor: getOccupancyColor(selectedZone.availableSpots, selectedZone.totalSpots),
                  width: `${(selectedZone.availableSpots / selectedZone.totalSpots) * 100}%`,
                }}
              />
            </div>
          </div>

          {/* Status Badge */}
          <div className="mb-4">
            <span
              className="inline-block px-3 py-1 rounded-full text-xs font-medium text-white"
              style={{
                backgroundColor: getOccupancyColor(selectedZone.availableSpots, selectedZone.totalSpots),
              }}
            >
              {getOccupancyLabel(selectedZone.availableSpots, selectedZone.totalSpots)}
            </span>
          </div>

          {/* Actions */}
          <button
            onClick={() => handleBookNow(selectedZone)}
            className="w-full px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
          >
            Book Now
          </button>
        </div>
      )}
    </div>
  )
}
