"use client"

import { useEffect } from "react"
import { useRouter } from 'next/navigation'
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Car, MapPin, Calendar, Shield, ArrowRight, Mail } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Users, Zap, TrendingUp, Clock, CheckCircle } from 'lucide-react'
import { ParkingMap } from '@/components/home/parking-map'

export default function HomePage() {
  const router = useRouter()
  const { user, isLoading } = useAuth()

  useEffect(() => {
    if (!isLoading && user) {
      router.push("/dashboard")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center">
              <Car className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg text-foreground">ParkEasy</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="outline">Log In</Button>
            </Link>
            <Link href="/signup">
              <Button>Sign Up</Button>
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl text-center">
          <div className="mb-8 flex justify-center">
            <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center">
              <Car className="h-10 w-10 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4">
            College Parking System
          </h1>
          <p className="text-xl text-muted-foreground mb-12">
            Reserve your spot before you arrive. Smart parking for students and staff.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/login">
              <Button size="lg" className="w-full sm:w-auto">
                Log In
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Sign Up
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-muted/30 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">Why Choose Us?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1: Live Parking Map */}
            <div className="bg-card border border-border rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
              <div className="flex justify-center mb-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Live Parking Map</h3>
              <p className="text-muted-foreground">
                Real-time availability of parking spots across campus. See exactly where spaces are available.
              </p>
            </div>

            {/* Feature 2: Easy Booking */}
            <div className="bg-card border border-border rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
              <div className="flex justify-center mb-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Easy Booking</h3>
              <p className="text-muted-foreground">
                Simple 3-step wizard to reserve your parking spot. Book in seconds, parking stress-free.
              </p>
            </div>

            {/* Feature 3: Secure & Fast */}
            <div className="bg-card border border-border rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
              <div className="flex justify-center mb-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Secure & Fast</h3>
              <p className="text-muted-foreground">
                Your data is protected with secure authentication. Experience lightning-fast bookings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Live Parking Map Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-foreground mb-4">Live Parking Map</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            See real-time availability of all parking spots across campus. Green indicates available spots, red shows occupied ones. Click on any spot to see more details.
          </p>
          <ParkingMap />
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">Campus at a Glance</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
              </div>
              <p className="text-3xl font-bold text-foreground mb-2">450+</p>
              <p className="text-muted-foreground">Parking Spots</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="h-6 w-6 text-primary" />
                </div>
              </div>
              <p className="text-3xl font-bold text-foreground mb-2">8,500+</p>
              <p className="text-muted-foreground">Active Users</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
              </div>
              <p className="text-3xl font-bold text-foreground mb-2">92%</p>
              <p className="text-muted-foreground">Spot Availability</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
              </div>
              <p className="text-3xl font-bold text-foreground mb-2">{'<'}60s</p>
              <p className="text-muted-foreground">Average Booking Time</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-muted/30 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="h-14 w-14 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
                  1
                </div>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Sign Up</h3>
              <p className="text-muted-foreground">
                Create your account with your college email and verify your identity in seconds.
              </p>
            </div>

            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="h-14 w-14 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
                  2
                </div>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Browse & Select</h3>
              <p className="text-muted-foreground">
                Explore available parking spots on the map and choose the one that best suits your needs.
              </p>
            </div>

            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="h-14 w-14 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
                  3
                </div>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Book & Park</h3>
              <p className="text-muted-foreground">
                Confirm your booking and head to your reserved spot. No more parking stress!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">What Students Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-500">★</span>
                ))}
              </div>
              <p className="text-muted-foreground mb-4">
                "ParkEasy has saved me so much time! I no longer waste 20 minutes looking for a parking spot. It's a game-changer!"
              </p>
              <p className="font-semibold text-foreground">Sarah Johnson</p>
              <p className="text-sm text-muted-foreground">Senior, Business Department</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-500">★</span>
                ))}
              </div>
              <p className="text-muted-foreground mb-4">
                "Finally, a solution that actually works. The real-time availability is incredibly accurate. Highly recommended!"
              </p>
              <p className="font-semibold text-foreground">Mike Chen</p>
              <p className="text-sm text-muted-foreground">Junior, Engineering Department</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-500">★</span>
                ))}
              </div>
              <p className="text-muted-foreground mb-4">
                "The booking process is so simple and intuitive. I got a spot in under a minute. Love this app!"
              </p>
              <p className="font-semibold text-foreground">Emma Davis</p>
              <p className="text-sm text-muted-foreground">Staff, Administrative Office</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-muted/30 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible>
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-foreground">
                <span className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  How do I cancel my booking?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                You can cancel your booking anytime from your "My Bookings" dashboard. Cancellations made 24 hours before your slot are free. Late cancellations may incur a small fee.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger className="text-foreground">
                <span className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  Can I book multiple spots?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Each user can have up to 2 active bookings at a time. This ensures fair access for all campus community members.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger className="text-foreground">
                <span className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  What vehicle types are supported?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                We support both 2-wheeler (bicycles, scooters, motorcycles) and 4-wheeler (cars, vans) parking spots. Select your vehicle type during signup to get relevant spot recommendations.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4">
              <AccordionTrigger className="text-foreground">
                <span className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  Is there a cost to use ParkEasy?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                ParkEasy is completely free for all students and staff. Your college parking fee covers the service, so just sign up and start booking!
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5">
              <AccordionTrigger className="text-foreground">
                <span className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  What if I arrive late to my booked spot?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Your booking is held for 15 minutes after your start time. If you're running late, please cancel and rebook to avoid penalties.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6">
              <AccordionTrigger className="text-foreground">
                <span className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  How secure is my personal data?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                We use industry-standard encryption and secure authentication protocols. Your data is never shared with third parties and is protected under our privacy policy.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Contact/Support Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto bg-card border border-border rounded-lg p-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Still Have Questions?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Our support team is here to help you with any questions or concerns. Reach out anytime!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="w-full sm:w-auto">
              <Mail className="mr-2 h-4 w-4" />
              Contact Support
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto">
              <Clock className="mr-2 h-4 w-4" />
              View Documentation
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto bg-primary text-primary-foreground rounded-lg p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to park smart?</h2>
          <p className="text-lg mb-8 opacity-90">
            Get started in minutes. Sign up or log in to reserve your first parking spot today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup">
              <Button size="lg" variant="secondary">
                Get Started
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="text-primary-foreground border-primary-foreground hover:bg-primary-foreground/10">
                Log In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center text-muted-foreground">
          <p>&copy; 2025 College Parking System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
