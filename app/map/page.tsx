'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/auth-context'
import { ChevronLeft, Search, MapPin, Navigation } from 'lucide-react'
import ParkingMap from '@/components/parking-map'
import { AuthProvider } from '@/contexts/auth-context'

interface College {
  id: string
  name: string
  coordinates: { x: number; y: number }
}

interface ParkingZone {
  id: string
  name: string
  x: number
  y: number
  free: number
  total: number
  collegeId: string
}

const COLLEGES: College[] = [
  { id: 'sagarmatha', name: 'Sagarmatha College', coordinates: { x: 50, y: 50 } },
  { id: 'pulchowk', name: 'Pulchowk Campus', coordinates: { x: 50, y: 50 } },
  { id: 'ku', name: 'Kathmandu University', coordinates: { x: 50, y: 50 } },
]

const PARKING_ZONES: ParkingZone[] = [
  { id: '1', name: 'Main Gate', x: 30, y: 20, free: 22, total: 35, collegeId: 'sagarmatha' },
  { id: '2', name: 'Canteen', x: 70, y: 35, free: 18, total: 30, collegeId: 'sagarmatha' },
  { id: '3', name: 'Library', x: 50, y: 60, free: 15, total: 25, collegeId: 'sagarmatha' },
  { id: '4', name: 'Main Gate', x: 40, y: 30, free: 28, total: 40, collegeId: 'pulchowk' },
  { id: '5', name: 'Sports Complex', x: 75, y: 65, free: 12, total: 20, collegeId: 'pulchowk' },
  { id: '6', name: 'Main Entrance', x: 35, y: 25, free: 30, total: 50, collegeId: 'ku' },
  { id: '7', name: 'Research Block', x: 65, y: 55, free: 25, total: 35, collegeId: 'ku' },
]

const getOccupancyColor = (free: number, total: number): string => {
  const occupancyRate = (free / total) * 100
  if (occupancyRate > 50) return '#22c55e'
  if (occupancyRate > 25) return '#eab308'
  return '#ef4444'
}

const getOccupancyLabel = (free: number, total: number): string => {
  const occupancyRate = (free / total) * 100
  if (occupancyRate > 50) return 'Available'
  if (occupancyRate > 25) return 'Limited'
  return 'Full'
}

export const metadata = {
  title: 'Live Parking Map - College Parking System',
  description: 'View real-time parking availability across all college campuses',
}

export default function MapPage() {
  const router = useRouter()
  const { user, isLoading } = useAuth()
  const [selectedCollege, setSelectedCollege] = useState<College>(COLLEGES[0])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedZone, setSelectedZone] = useState<ParkingZone | null>(null)

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login')
    }
  }, [user, isLoading, router])

  if (isLoading || !user) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
          <p className="text-foreground">Loading map...</p>
        </div>
      </div>
    )
  }

  const filteredZones = PARKING_ZONES.filter(
    (zone) => zone.collegeId === selectedCollege.id && zone.name.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleBookNow = (zone: ParkingZone) => {
    router.push('/bookings/new')
  }

  return (
    <div className="w-full h-screen flex flex-col bg-background">
      {/* Top Bar */}
      <div className="bg-card border-b border-border p-4 shadow-sm">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <button
              onClick={() => router.back()}
              className="p-2 hover:bg-muted rounded-lg transition-colors text-foreground"
              aria-label="Go back"
            >
              <ChevronLeft size={24} />
            </button>
            <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <MapPin size={28} className="text-primary" />
              Live Parking Map
            </h1>
            <div className="ml-auto flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="text-sm text-foreground">
                <p className="font-medium">{user.name}</p>
                <p className="text-muted-foreground capitalize text-xs">{user.role}</p>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex gap-4 flex-col md:flex-row">
            <select
              value={selectedCollege.id}
              onChange={(e) => {
                const college = COLLEGES.find((c) => c.id === e.target.value)
                if (college) {
                  setSelectedCollege(college)
                  setSearchTerm('')
                  setSelectedZone(null)
                }
              }}
              className="px-4 py-2 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {COLLEGES.map((college) => (
                <option key={college.id} value={college.id} className="bg-background text-foreground">
                  {college.name}
                </option>
              ))}
            </select>

            <div className="flex-1 relative">
              <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search zones..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Map and Zones Grid */}
      <div className="flex-1 flex gap-4 p-4 max-w-7xl mx-auto w-full overflow-hidden">
        {/* Leaflet Map */}
        <div className="flex-1 rounded-lg overflow-hidden border border-border shadow-lg bg-muted relative">
          <ParkingMap colleges={COLLEGES} zones={filteredZones} selectedZone={selectedZone} setSelectedZone={setSelectedZone} />
        </div>

        {/* Zones List */}
        <div className="hidden lg:flex flex-col gap-4 w-80 bg-card rounded-lg border border-border p-4 overflow-y-auto">
          <h3 className="font-bold text-foreground text-lg">Parking Zones</h3>
          <div className="space-y-3">
            {filteredZones.length > 0 ? (
              filteredZones.map((zone) => (
                <div
                  key={zone.id}
                  onClick={() => setSelectedZone(zone)}
                  className={`p-3 rounded-lg cursor-pointer transition-all border ${
                    selectedZone?.id === zone.id
                      ? 'bg-primary bg-opacity-10 border-primary'
                      : 'bg-muted border-border hover:border-primary'
                  }`}
                >
                  <p className="font-semibold text-foreground">{zone.name}</p>
                  <p className="text-sm text-muted-foreground mb-2">
                    {zone.free} / {zone.total} free
                  </p>
                  <div className="w-full bg-muted rounded-full h-2 mb-2">
                    <div
                      className={`h-2 rounded-full ${
                        zone.free / zone.total > 0.5
                          ? 'bg-green-500'
                          : zone.free / zone.total > 0.25
                            ? 'bg-yellow-500'
                            : 'bg-red-500'
                      }`}
                      style={{ width: `${(zone.free / zone.total) * 100}%` }}
                    ></div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-foreground">{getOccupancyLabel(zone.free, zone.total)}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleBookNow(zone)
                      }}
                      className="px-3 py-1 bg-primary text-primary-foreground rounded text-xs font-medium hover:opacity-90 transition-opacity"
                    >
                      Book
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground text-sm py-8 text-center">No zones found</p>
            )}
          </div>

          {/* Legend */}
          <div className="mt-6 pt-4 border-t border-border">
            <p className="text-xs font-semibold text-foreground mb-3">Availability Legend</p>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#22c55e' }}></div>
                <span className="text-xs text-muted-foreground">&gt; 50% Available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#eab308' }}></div>
                <span className="text-xs text-muted-foreground">25-50% Limited</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#ef4444' }}></div>
                <span className="text-xs text-muted-foreground">&lt; 25% Full</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Selected Zone Details (Mobile) */}
      {selectedZone && (
        <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 flex items-end z-40">
          <div className="w-full bg-card rounded-t-2xl p-4 border-t border-border">
            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-lg text-foreground">{selectedZone.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {selectedZone.free} / {selectedZone.total} spots available
                </p>
              </div>
              <div className="w-full bg-muted rounded-full h-3">
                <div
                  className={`h-3 rounded-full ${
                    selectedZone.free / selectedZone.total > 0.5
                      ? 'bg-green-500'
                      : selectedZone.free / selectedZone.total > 0.25
                        ? 'bg-yellow-500'
                        : 'bg-red-500'
                  }`}
                  style={{ width: `${(selectedZone.free / selectedZone.total) * 100}%` }}
                ></div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setSelectedZone(null)}
                  className="flex-1 px-4 py-2 rounded-lg border border-input text-foreground hover:bg-muted transition-colors"
                >
                  Close
                </button>
                <button
                  onClick={() => handleBookNow(selectedZone)}
                  className="flex-1 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
