"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Car, Clock, MapPin, Menu, X, Moon, Sun, LogOut, Settings } from 'lucide-react'
import { mockBookings, mockParkingSpots, mockTimeSlots, mockColleges } from "@/lib/mock-data"
import { useAuth } from "@/contexts/auth-context"
import Link from "next/link"
import { useRouter } from 'next/navigation'

export function UserDashboard() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [selectedCollege, setSelectedCollege] = useState("sagarmatha")
  const [searchQuery, setSearchQuery] = useState("")
  const [confetti, setConfetti] = useState(false)

  useEffect(() => {
    const savedDarkMode = localStorage.getItem("parking-dark-mode") === "true"
    setDarkMode(savedDarkMode)
    if (savedDarkMode) {
      document.documentElement.classList.add("dark")
    }
  }, [])

  const handleDarkModeToggle = () => {
    const newDarkMode = !darkMode
    setDarkMode(newDarkMode)
    localStorage.setItem("parking-dark-mode", String(newDarkMode))
    if (newDarkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  const handleQuickBook = () => {
    setConfetti(true)
    setTimeout(() => setConfetti(false), 1500)
  }

  const college = mockColleges.find((c) => c.id === selectedCollege)
  const userBookings = mockBookings.filter((b) => b.userId === user?.id)
  const activeBookings = userBookings.filter((b) => b.status === "active")
  const availableSpots = mockParkingSpots.filter((s) => s.status === "available")
  const totalOccupancy = college
    ? Math.round((college.zones.reduce((sum, z) => sum + z.occupiedSpots, 0) / college.zones.reduce((sum, z) => sum + z.totalSpots, 0)) * 100)
    : 0

  const topZones = college ? [...college.zones].sort((a, b) => b.availableSpots - a.availableSpots).slice(0, 3) : []

  const recentBookings = userBookings.slice(0, 3)

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? "dark bg-slate-950" : "bg-slate-50"}`}>
      {confetti && (
        <div className="fixed inset-0 pointer-events-none">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="fixed w-2 h-2 bg-blue-500 rounded-full animate-bounce"
              style={{
                left: Math.random() * 100 + "%",
                top: -10,
                animation: `fall ${1 + Math.random() * 1}s linear forwards`,
              }}
            />
          ))}
          <style>{`
            @keyframes fall {
              to {
                transform: translateY(100vh) rotate(360deg);
                opacity: 0;
              }
            }
          `}</style>
        </div>
      )}

      <header className={`sticky top-0 z-50 border-b ${darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2">
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <div className="flex items-center gap-2">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${darkMode ? "bg-blue-600" : "bg-blue-500"}`}>
                <Car className="w-6 h-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-bold">ParkHub</h1>
                <p className={`text-xs ${darkMode ? "text-slate-400" : "text-slate-500"}`}>College Parking</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <button onClick={handleDarkModeToggle} className={`p-2 rounded-lg transition-colors ${darkMode ? "bg-slate-800 hover:bg-slate-700" : "bg-slate-100 hover:bg-slate-200"}`}>
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <div className={`h-8 w-px ${darkMode ? "bg-slate-800" : "bg-slate-200"}`} />
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${darkMode ? "bg-blue-600 text-white" : "bg-blue-100 text-blue-600"}`}>
                {user?.name.charAt(0).toUpperCase()}
              </div>
              <span className="hidden sm:inline text-sm font-medium">{user?.name.split(" ")[0]}</span>
            </div>
            <button onClick={handleLogout} className={`p-2 rounded-lg transition-colors ${darkMode ? "hover:bg-slate-800" : "hover:bg-slate-100"}`} title="Logout">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        <aside
          className={`fixed lg:relative left-0 top-16 lg:top-0 h-[calc(100vh-64px)] w-64 transition-transform duration-300 transform ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          } ${darkMode ? "bg-slate-900 border-r border-slate-800" : "bg-white border-r border-slate-200"} z-40 overflow-y-auto`}
        >
          <div className="p-6 space-y-6">
            <div className={`p-4 rounded-lg ${darkMode ? "bg-slate-800" : "bg-slate-100"}`}>
              <p className={`text-xs font-semibold uppercase tracking-wider ${darkMode ? "text-slate-400" : "text-slate-500"}`}>Role</p>
              <p className="text-sm font-bold capitalize mt-1">{user?.role}</p>
            </div>

            <nav className="space-y-3">
              {[
                { label: "Dashboard", href: "/dashboard", icon: MapPin },
                { label: "Live Map", href: "/map", icon: MapPin },
                { label: "My Bookings", href: "/my-bookings", icon: Calendar },
                { label: "New Booking", href: "/bookings/new", icon: Car },
                { label: "Profile", href: "#", icon: Settings },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
                      darkMode ? "hover:bg-slate-800 text-slate-300 hover:text-white" : "hover:bg-slate-100 text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-sm">{item.label}</span>
                  </Link>
                )
              })}
            </nav>
          </div>
        </aside>

        <main className="flex-1 w-full lg:w-auto overflow-auto">
          <div className="container mx-auto p-4 sm:p-6 space-y-6">
            {/* Welcome Section */}
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user?.name.split(" ")[0]}</h1>
              <p className={`${darkMode ? "text-slate-400" : "text-slate-600"}`}>Manage your parking bookings and find available spots</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? "text-slate-300" : "text-slate-700"}`}>Select College</label>
                <select
                  value={selectedCollege}
                  onChange={(e) => setSelectedCollege(e.target.value)}
                  className={`w-full px-4 py-2 rounded-lg border transition-colors ${
                    darkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-white border-slate-300 text-slate-900"
                  }`}
                >
                  {mockColleges.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? "text-slate-300" : "text-slate-700"}`}>Search Zone</label>
                <input
                  type="text"
                  placeholder="Search parking zones..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full px-4 py-2 rounded-lg border transition-colors ${
                    darkMode ? "bg-slate-800 border-slate-700 text-white placeholder-slate-500" : "bg-white border-slate-300 text-slate-900 placeholder-slate-400"
                  }`}
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <Card className={darkMode ? "bg-slate-800 border-slate-700" : ""}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Free Spots</CardTitle>
                  <Car className={`w-4 h-4 ${darkMode ? "text-blue-400" : "text-blue-500"}`} />
                </CardHeader>
                <CardContent>
                  <div className={`text-3xl font-bold ${darkMode ? "text-green-400" : "text-green-600"}`}>
                    {college ? college.zones.reduce((sum, z) => sum + z.availableSpots, 0) : 0}
                  </div>
                  <p className={`text-xs mt-1 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                    {college ? college.zones.reduce((sum, z) => sum + z.totalSpots, 0) : 0} total spots
                  </p>
                </CardContent>
              </Card>

              <Card className={darkMode ? "bg-slate-800 border-slate-700" : ""}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Occupancy</CardTitle>
                  <MapPin className={`w-4 h-4 ${darkMode ? "text-purple-400" : "text-purple-500"}`} />
                </CardHeader>
                <CardContent>
                  <div className={`text-3xl font-bold ${darkMode ? "text-purple-400" : "text-purple-600"}`}>{totalOccupancy}%</div>
                  <div className={`w-full h-2 rounded-full mt-2 ${darkMode ? "bg-slate-700" : "bg-slate-200"}`}>
                    <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full" style={{ width: `${totalOccupancy}%` }} />
                  </div>
                </CardContent>
              </Card>

              <Card className={darkMode ? "bg-slate-800 border-slate-700" : ""}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Your Bookings</CardTitle>
                  <Calendar className={`w-4 h-4 ${darkMode ? "text-orange-400" : "text-orange-500"}`} />
                </CardHeader>
                <CardContent>
                  <div className={`text-3xl font-bold ${darkMode ? "text-orange-400" : "text-orange-600"}`}>{activeBookings.length}</div>
                  <p className={`text-xs mt-1 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>Active reservations</p>
                </CardContent>
              </Card>
            </div>

            <Card className={darkMode ? "bg-slate-800 border-slate-700" : ""}>
              <CardHeader>
                <CardTitle>Quick Book - Top Available Zones</CardTitle>
                <CardDescription>Book the best available parking zones</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 md:grid-cols-3">
                  {topZones.map((zone) => (
                    <div key={zone.id} className={`p-4 rounded-lg border ${darkMode ? "bg-slate-700 border-slate-600 hover:bg-slate-650" : "bg-slate-50 border-slate-200 hover:bg-slate-100"} transition-colors`}>
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="font-semibold">{zone.name}</p>
                          <p className={`text-sm ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
                            {zone.availableSpots} / {zone.totalSpots} available
                          </p>
                        </div>
                        <span className={`text-xs font-bold px-2 py-1 rounded ${darkMode ? "bg-green-900 text-green-300" : "bg-green-100 text-green-700"}`}>
                          {Math.round((zone.availableSpots / zone.totalSpots) * 100)}%
                        </span>
                      </div>
                      <Link href="/bookings/new">
                        <Button onClick={handleQuickBook} size="sm" className="w-full">
                          Book Now
                        </Button>
                      </Link>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className={darkMode ? "bg-slate-800 border-slate-700" : ""}>
              <CardHeader>
                <CardTitle>Recent Bookings</CardTitle>
                <CardDescription>Your last 3 parking reservations</CardDescription>
              </CardHeader>
              <CardContent>
                {recentBookings.length === 0 ? (
                  <div className="text-center py-8">
                    <Calendar className={`w-12 h-12 mx-auto mb-4 ${darkMode ? "text-slate-600" : "text-slate-400"}`} />
                    <p className={`${darkMode ? "text-slate-400" : "text-slate-600"}`}>No bookings yet</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {recentBookings.map((booking) => {
                      const spot = mockParkingSpots.find((s) => s.id === booking.spotId)
                      const timeSlot = mockTimeSlots.find((t) => t.id === booking.timeSlotId)
                      return (
                        <div key={booking.id} className={`flex items-center gap-3 p-4 rounded-lg ${darkMode ? "bg-slate-700" : "bg-slate-50"}`}>
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${darkMode ? "bg-blue-900" : "bg-blue-100"}`}>
                            <Car className={`w-5 h-5 ${darkMode ? "text-blue-400" : "text-blue-600"}`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold truncate">{spot?.spotNumber}</p>
                            <p className={`text-xs ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                              {timeSlot?.startTime} - {timeSlot?.endTime}
                            </p>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${darkMode ? "bg-green-900 text-green-300" : "bg-green-100 text-green-700"}`}>
                              Active
                            </span>
                            <p className={`text-xs mt-1 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                              {new Date(booking.date).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
