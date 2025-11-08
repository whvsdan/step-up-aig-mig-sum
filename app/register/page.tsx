"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useState } from "react"
import { Check, AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useRouter } from "next/navigation"

const tickets = [
  {
    id: "early-bird",
    name: "Early Bird",
    price: 350,
    description: "Available for early registrants",
    features: [
      "3-day conference access",
      "All sessions & workshops",
      "Welcome reception",
      "Networking meals",
      "Event materials",
      "Digital certificate",
    ],
  },
  {
    id: "standard",
    name: "Standard",
    price: 450,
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
  },
  {
    id: "vip",
    name: "VIP",
    price: 750,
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
  },
]

export default function Register() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedTicket, setSelectedTicket] = useState("standard")
  const [quantity, setQuantity] = useState("1")
  const [registrationInfo, setRegistrationInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    organization: "",
    country: "",
    dietaryRestrictions: "",
  })

  const handleInputChange = (field: string, value: string) => {
    setRegistrationInfo({
      ...registrationInfo,
      [field]: value,
    })
  }

  const ticketData = tickets.find((t) => t.id === selectedTicket)
  const totalPrice = (ticketData?.price || 0) * Number.parseInt(quantity)

  const isStep1Valid =
    registrationInfo.firstName && registrationInfo.lastName && registrationInfo.email && registrationInfo.phone

  const handleCheckout = () => {
    // Simulate payment processing
    setTimeout(() => {
      router.push("/confirmation")
    }, 500)
  }

  return (
    <>
      <Navbar />
      <main>
        <section className="py-20 bg-background min-h-[calc(100vh-4rem)]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="text-5xl font-bold mb-4">Register for Migration Summit 2026</h1>
              <p className="text-xl text-foreground/70">March 25-27, 2026 | Dublin Convention Centre</p>
            </div>

            {/* Step Indicator */}
            <div className="flex justify-center gap-4 mb-12">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center gap-2">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                      step === currentStep
                        ? "bg-primary text-primary-foreground"
                        : step < currentStep
                          ? "bg-primary/30 text-primary"
                          : "bg-muted text-foreground/50"
                    }`}
                  >
                    {step < currentStep ? <Check size={20} /> : step}
                  </div>
                  {step < 3 && (
                    <div className={`w-12 h-1 transition-all ${step < currentStep ? "bg-primary" : "bg-muted"}`}></div>
                  )}
                </div>
              ))}
            </div>

            {/* Steps */}
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2">
                {/* Step 1: Personal Information */}
                {currentStep === 1 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Step 1: Your Information</CardTitle>
                      <CardDescription>Please provide your personal details</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="firstName">First Name *</Label>
                          <Input
                            id="firstName"
                            placeholder="John"
                            value={registrationInfo.firstName}
                            onChange={(e) => handleInputChange("firstName", e.target.value)}
                          />
                        </div>
                        <div>
                          <Label htmlFor="lastName">Last Name *</Label>
                          <Input
                            id="lastName"
                            placeholder="Doe"
                            value={registrationInfo.lastName}
                            onChange={(e) => handleInputChange("lastName", e.target.value)}
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="john@example.com"
                          value={registrationInfo.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                        />
                      </div>

                      <div>
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          placeholder="+1 (555) 123-4567"
                          value={registrationInfo.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="organization">Organization</Label>
                          <Input
                            id="organization"
                            placeholder="e.g., United Nations"
                            value={registrationInfo.organization}
                            onChange={(e) => handleInputChange("organization", e.target.value)}
                          />
                        </div>
                        <div>
                          <Label htmlFor="country">Country</Label>
                          <Input
                            id="country"
                            placeholder="e.g., Ireland"
                            value={registrationInfo.country}
                            onChange={(e) => handleInputChange("country", e.target.value)}
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="dietary">Dietary Restrictions</Label>
                        <Input
                          id="dietary"
                          placeholder="e.g., Vegetarian, Gluten-free, None"
                          value={registrationInfo.dietaryRestrictions}
                          onChange={(e) => handleInputChange("dietaryRestrictions", e.target.value)}
                        />
                      </div>

                      <div className="pt-4">
                        <Button
                          size="lg"
                          className="w-full bg-primary hover:bg-primary/90"
                          onClick={() => setCurrentStep(2)}
                          disabled={!isStep1Valid}
                        >
                          Continue to Ticket Selection
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Step 2: Ticket Selection */}
                {currentStep === 2 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Step 2: Choose Your Ticket</CardTitle>
                      <CardDescription>Select the ticket type and quantity</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        {tickets.map((ticket) => (
                          <div key={ticket.id} className="flex items-start gap-3 cursor-pointer">
                            <RadioGroup value={selectedTicket} onValueChange={setSelectedTicket}>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value={ticket.id} id={ticket.id} />
                              </div>
                            </RadioGroup>
                            <label
                              htmlFor={ticket.id}
                              className="flex-1 cursor-pointer p-4 border border-border rounded-lg hover:border-primary transition-colors"
                              onClick={() => setSelectedTicket(ticket.id)}
                            >
                              <div className="font-bold">{ticket.name}</div>
                              <div className="text-sm text-foreground/60 mb-2">{ticket.description}</div>
                              <div className="font-semibold text-lg text-primary">${ticket.price}</div>
                              <div className="text-xs text-foreground/50 mt-2 space-y-1">
                                {ticket.features.slice(0, 3).map((feature, idx) => (
                                  <div key={idx}>{feature}</div>
                                ))}
                              </div>
                            </label>
                          </div>
                        ))}
                      </div>

                      <div className="border-t pt-4">
                        <Label htmlFor="quantity">Number of Tickets</Label>
                        <Input
                          id="quantity"
                          type="number"
                          min="1"
                          max="10"
                          value={quantity}
                          onChange={(e) => setQuantity(e.target.value)}
                          className="mt-2"
                        />
                      </div>

                      <div className="pt-4 flex gap-2">
                        <Button
                          size="lg"
                          variant="outline"
                          className="flex-1 bg-transparent"
                          onClick={() => setCurrentStep(1)}
                        >
                          Back
                        </Button>
                        <Button
                          size="lg"
                          className="flex-1 bg-primary hover:bg-primary/90"
                          onClick={() => setCurrentStep(3)}
                        >
                          Continue to Checkout
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Step 3: Review & Checkout */}
                {currentStep === 3 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Step 3: Review & Proceed to Payment</CardTitle>
                      <CardDescription>Review your registration details</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <Alert>
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>
                          Payment processing will be handled securely by Stripe. Your information is encrypted.
                        </AlertDescription>
                      </Alert>

                      <div className="space-y-4 bg-muted/30 p-4 rounded-lg">
                        <div>
                          <h4 className="font-semibold text-sm text-foreground/60">Personal Information</h4>
                          <p className="font-medium mt-1">
                            {registrationInfo.firstName} {registrationInfo.lastName}
                          </p>
                          <p className="text-sm text-foreground/60">{registrationInfo.email}</p>
                          {registrationInfo.organization && (
                            <p className="text-sm text-foreground/60">{registrationInfo.organization}</p>
                          )}
                        </div>

                        <div className="border-t border-border pt-3">
                          <h4 className="font-semibold text-sm text-foreground/60">Ticket Selection</h4>
                          <div className="flex justify-between items-center mt-2">
                            <div>
                              <p className="font-medium">{ticketData?.name} Ticket</p>
                              <p className="text-sm text-foreground/60">Quantity: {quantity}</p>
                            </div>
                            <p className="font-semibold">${ticketData?.price}/ticket</p>
                          </div>
                        </div>

                        <div className="border-t border-border pt-3 flex justify-between items-center text-lg font-bold">
                          <span>Total Amount</span>
                          <span className="text-primary">${totalPrice}</span>
                        </div>
                      </div>

                      <div className="pt-4 flex gap-2">
                        <Button
                          size="lg"
                          variant="outline"
                          className="flex-1 bg-transparent"
                          onClick={() => setCurrentStep(2)}
                        >
                          Back
                        </Button>
                        <Button size="lg" className="flex-1 bg-primary hover:bg-primary/90" onClick={handleCheckout}>
                          Proceed to Payment
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>

              {/* Sidebar: Order Summary */}
              <div>
                <Card className="sticky top-20">
                  <CardHeader>
                    <CardTitle>Order Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-foreground/60">Ticket Type</span>
                        <span className="font-medium">{ticketData?.name}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-foreground/60">Unit Price</span>
                        <span className="font-medium">${ticketData?.price}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-foreground/60">Quantity</span>
                        <span className="font-medium">{quantity}</span>
                      </div>
                    </div>

                    <div className="border-t border-border pt-2">
                      <div className="flex justify-between">
                        <span className="font-semibold">Total</span>
                        <span className="text-xl font-bold text-primary">${totalPrice}</span>
                      </div>
                    </div>

                    <div className="bg-muted/30 p-3 rounded text-xs text-foreground/60 space-y-1">
                      <p className="font-semibold mb-2">What's Included:</p>
                      {ticketData?.features.slice(0, 4).map((feature, idx) => (
                        <div key={idx} className="flex gap-2">
                          <Check size={14} className="text-primary flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </div>
                      ))}
                      {ticketData && ticketData.features.length > 4 && (
                        <p className="pt-2 text-foreground/50">+ {ticketData.features.length - 4} more</p>
                      )}
                    </div>

                    <div className="text-xs text-foreground/60 pt-2">
                      <p className="mb-2">Event Date</p>
                      <p className="font-semibold">March 25-27, 2026</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
