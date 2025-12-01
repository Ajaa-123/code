'use client'

import { useState } from 'react'
import { MapPin, Check, X } from 'lucide-react'
import { mockParkingSpots } from '@/lib/mock-data'

export function ParkingMap() {
  const [selectedSpot, setSelectedSpot] = useState<string | null>(null)
  const [filterType, setFilterType] = useState<'all' | '2-wheeler' | '4-wheeler'>('all')

  const filteredSpots = mockParkingSpots.filter(
    spot => filterType === 'all' || spot.type === filterType
  )

  const availableSpots = filteredSpots.filter(spot => spot.availability)
  const occupiedSpots = filteredSpots.filter(spot => !spot.availability)

  return (
    <div className="w-full">
      {/* Filter Controls */}
      <div className="mb-6 flex flex-wrap gap-3">
        <button
          onClick={() => setFilterType('all')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            filterType === 'all'
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-foreground hover:bg-muted/80'
          }`}
        >
          All Spots ({filteredSpots.length})
        </button>
        <button
          onClick={() => setFilterType('2-wheeler')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            filterType === '2-wheeler'
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-foreground hover:bg-muted/80'
          }`}
        >
          2-Wheeler ({filteredSpots.filter(s => s.type === '2-wheeler').length})
        </button>
        <button
          onClick={() => setFilterType('4-wheeler')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            filterType === '4-wheeler'
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-foreground hover:bg-muted/80'
          }`}
        >
          4-Wheeler ({filteredSpots.filter(s => s.type === '4-wheeler').length})
        </button>
      </div>

      {/* Map Grid */}
      <div className="bg-card border border-border rounded-lg p-8 mb-6">
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3">
          {filteredSpots.map(spot => (
            <button
              key={spot.id}
              onClick={() => setSelectedSpot(selectedSpot === spot.id ? null : spot.id)}
              className={`aspect-square rounded-lg font-semibold text-sm transition-all transform hover:scale-105 flex items-center justify-center ${
                spot.availability
                  ? selectedSpot === spot.id
                    ? 'bg-primary text-primary-foreground ring-2 ring-primary ring-offset-2'
                    : 'bg-green-500/20 text-green-600 border border-green-500/50 hover:bg-green-500/30'
                  : 'bg-red-500/20 text-red-600 border border-red-500/50 cursor-not-allowed'
              }`}
              disabled={!spot.availability}
            >
              {spot.spotNumber}
            </button>
          ))}
        </div>
      </div>

      {/* Legend & Stats */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Check className="h-5 w-5 text-green-600" />
            <span className="font-semibold text-foreground">Available</span>
          </div>
          <p className="text-2xl font-bold text-green-600">{availableSpots.length}</p>
          <p className="text-sm text-muted-foreground">spots available right now</p>
        </div>

        <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <X className="h-5 w-5 text-red-600" />
            <span className="font-semibold text-foreground">Occupied</span>
          </div>
          <p className="text-2xl font-bold text-red-600">{occupiedSpots.length}</p>
          <p className="text-sm text-muted-foreground">spots currently in use</p>
        </div>

        <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="h-5 w-5 text-primary" />
            <span className="font-semibold text-foreground">Availability</span>
          </div>
          <p className="text-2xl font-bold text-primary">
            {Math.round((availableSpots.length / filteredSpots.length) * 100)}%
          </p>
          <p className="text-sm text-muted-foreground">occupancy rate</p>
        </div>
      </div>

      {/* Selected Spot Details */}
      {selectedSpot && (
        <div className="mt-6 bg-primary/5 border border-primary/20 rounded-lg p-4">
          <p className="text-sm text-muted-foreground mb-2">Selected Spot</p>
          <p className="text-lg font-semibold text-foreground">
            Spot #{mockParkingSpots.find(s => s.id === selectedSpot)?.spotNumber}
          </p>
          <p className="text-sm text-muted-foreground">
            Location: {mockParkingSpots.find(s => s.id === selectedSpot)?.location}
          </p>
          <p className="text-sm text-muted-foreground">
            Type: {mockParkingSpots.find(s => s.id === selectedSpot)?.type}
          </p>
        </div>
      )}
    </div>
  )
}
