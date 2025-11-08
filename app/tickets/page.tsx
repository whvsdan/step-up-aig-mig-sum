"use client"

import Link from "next/link"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import { useState } from "react"

const tickets = [
  {
    id: "early-bird",
    name: "Early Bird",
    price: "$350",
    description: "Available for early registrants",
    features: [
      "3-day conference access",
      "All sessions & workshops",
      "Welcome reception",
      "Networking meals",
      "Event materials",
      "Digital certificate",
    ],
    featured: false,
  },
  {
    id: "standard",
    name: "Standard",
    price: "$450",
    description: "Regular admission",
    features: [
      "3-day conference access",
      "All sessions & workshops",
      "Welcome reception",
      "Networking meals",
      "Event materials",
      "Digital certificate",
      "Priority seating",
    ],
    featured: true,
  },
  {
    id: "vip",
    name: "VIP",
    price: "$750",
    description: "Premium experience",
    features: [
      "All Standard features",
      "VIP lounge access",
      "Private networking breakfast",
      "One-on-one speaker time",
      "Premium materials package",
      "Exclusive afterparty",
      "Dedicated support",
    ],
    featured: false,
  },
  {
    id: "group",
    name: "Group (5+)",
    price: "$380/person",
    description: "Special group rates",
    features: [
      "Full 3-day access",
      "All sessions & workshops",
      "Group registration discount",
      "Welcome reception",
      "Networking meals",
      "Event materials",
      "Dedicated group coordinator",
    ],
    featured: false,
  },
]

export default function Tickets() {
  const [selectedTickets, setSelectedTickets] = useState<string[]>([])

  const toggleTicket = (ticketId: string) => {
    setSelectedTickets((prev) => (prev.includes(ticketId) ? prev.filter((id) => id !== ticketId) : [...prev, ticketId]))
  }

  const selectedCount = selectedTickets.length
  const selectedTotal = tickets
    .filter((t) => selectedTickets.includes(t.id))
    .reduce((sum, t) => sum + Number.parseFloat(t.price.replace(/[^\d.]/g, "")), 0)

  return (
    <>
      <Navbar />
      <main>
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 space-y-4">
              <h1 className="text-5xl font-bold gradient-text">Event Tickets</h1>
              <p className="text-xl text-foreground/70">Choose your pass and join us in Dublin</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {tickets.map((ticket) => (
                <div
                  key={ticket.id}
                  onClick={() => toggleTicket(ticket.id)}
                  className={`rounded-xl border-2 transition-all cursor-pointer group relative ${
                    selectedTickets.includes(ticket.id)
                      ? "border-primary bg-gradient-to-br from-primary/15 to-secondary/10 shadow-xl scale-105"
                      : ticket.featured
                        ? "border-primary/30 bg-gradient-to-br from-primary/10 to-secondary/10 shadow-lg scale-105 hover:border-primary/50"
                        : "border-border bg-card hover:border-primary/50 hover:shadow-lg hover-lift"
                  } p-6 flex flex-col`}
                >
                  <div
                    className={`absolute top-4 right-4 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ease-out ${
                      selectedTickets.includes(ticket.id)
                        ? "bg-primary border-primary"
                        : "border-primary/30 group-hover:border-primary"
                    }`}
                  >
                    {selectedTickets.includes(ticket.id) && <Check className="w-4 h-4 text-white" />}
                  </div>

                  {ticket.featured && !selectedTickets.includes(ticket.id) && (
                    <div className="absolute -top-3 left-4 bg-gradient-to-r from-primary to-secondary text-white px-3 py-1 rounded-full text-xs font-semibold">
                      Most Popular
                    </div>
                  )}

                  <h3 className="text-2xl font-bold mb-2 text-foreground">{ticket.name}</h3>
                  <p className="text-sm text-foreground/60 mb-4">{ticket.description}</p>

                  <div className="mb-6">
                    <span className="text-4xl font-bold gradient-text">{ticket.price}</span>
                  </div>

                  <ul className="space-y-3 mb-8 flex-1">
                    {ticket.features.map((feature, featureIdx) => (
                      <li key={featureIdx} className="flex gap-3 items-start text-sm">
                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-foreground/80">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    className={`w-full transition-all duration-300 ease-out hover:scale-105 active:scale-95 ${
                      selectedTickets.includes(ticket.id)
                        ? "bg-primary hover:bg-primary/90 text-white"
                        : "bg-foreground/10 hover:bg-primary hover:text-white text-foreground"
                    }`}
                    size="lg"
                  >
                    {selectedTickets.includes(ticket.id) ? "Selected" : "Select Ticket"}
                  </Button>
                </div>
              ))}
            </div>

            {selectedCount > 0 && (
              <div className="sticky bottom-0 glass-card rounded-2xl p-6 mb-8 animate-fade-in">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-foreground/60">Selected Tickets</p>
                    <p className="text-2xl font-bold gradient-text">
                      {selectedCount} ticket{selectedCount !== 1 ? "s" : ""} - ${selectedTotal.toFixed(2)}
                    </p>
                  </div>
                  <Link href="/register" className="flex-1 sm:flex-none">
                    <Button className="bg-gradient-to-r from-primary to-secondary hover:shadow-lg transition-all duration-300 ease-out hover:scale-105 text-white w-full sm:w-auto">
                      Proceed to Register
                    </Button>
                  </Link>
                </div>
              </div>
            )}

            {/* FAQ Section */}
            <div className="glass-card rounded-xl p-8 mt-16">
              <h2 className="text-2xl font-bold mb-6">Ticket FAQs</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Can I get a refund?</h4>
                  <p className="text-foreground/70 text-sm">
                    Refunds are available up to 14 days before the event. After that date, tickets are non-refundable.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Do group discounts apply?</h4>
                  <p className="text-foreground/70 text-sm">
                    Yes! Groups of 5 or more receive special pricing. Contact our team for details.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">What's included in the ticket?</h4>
                  <p className="text-foreground/70 text-sm">
                    All tickets include 3-day conference access, meals, and materials. VIP tickets add premium perks.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Do student discounts exist?</h4>
                  <p className="text-foreground/70 text-sm">
                    Yes, valid students receive 20% off. Bring your student ID for verification.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
