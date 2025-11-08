"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Download, Copy, CheckCircle } from "lucide-react"
import QRCode from "qrcode"

interface TicketData {
  ticketId: string
  firstName: string
  lastName: string
  email: string
  ticketType: string
  price: number
  quantity: number
  totalAmount: number
  registrationDate: string
  eventDate: string
}

export default function Confirmation() {
  const [qrCode, setQrCode] = useState<string>("")
  const [copied, setCopied] = useState(false)
  const [ticketData] = useState<TicketData>({
    ticketId: "SUMMIT-2026-" + Math.random().toString(36).substr(2, 9).toUpperCase(),
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com",
    ticketType: "VIP",
    price: 750,
    quantity: 1,
    totalAmount: 750,
    registrationDate: new Date().toLocaleDateString(),
    eventDate: "March 25-27, 2026",
  })

  useEffect(() => {
    // Generate QR code with ticket information
    const qrData = JSON.stringify({
      ticketId: ticketData.ticketId,
      name: `${ticketData.firstName} ${ticketData.lastName}`,
      email: ticketData.email,
      ticketType: ticketData.ticketType,
    })

    QRCode.toDataURL(qrData, {
      width: 300,
      margin: 2,
      color: {
        dark: "#4F46E5",
        light: "#FFFFFF",
      },
    })
      .then((url) => setQrCode(url))
      .catch(() => console.error("Error generating QR code"))
  }, [ticketData])

  const copyTicketId = () => {
    navigator.clipboard.writeText(ticketData.ticketId)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const downloadTicket = () => {
    // Simulate downloading ticket as PDF
    const element = document.getElementById("ticket-card")
    if (element) {
      const printWindow = window.open("", "", "width=800,height=600")
      if (printWindow) {
        printWindow.document.write(element.innerHTML)
        printWindow.print()
      }
    }
  }

  return (
    <>
      <Navbar />
      <main>
        <section className="py-20 bg-background min-h-[calc(100vh-4rem)]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Success Header */}
            <div className="text-center mb-12">
              <div className="flex justify-center mb-4">
                <CheckCircle className="w-16 h-16 text-green-500" />
              </div>
              <h1 className="text-5xl font-bold mb-4">Registration Confirmed!</h1>
              <p className="text-xl text-foreground/70">
                A confirmation email has been sent to <span className="font-semibold">{ticketData.email}</span>
              </p>
            </div>

            {/* Ticket Card */}
            <div id="ticket-card" className="mb-8">
              <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5 overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-primary to-accent text-primary-foreground pb-8">
                  <CardTitle className="text-3xl mb-2">Migration Summit 2026</CardTitle>
                  <CardDescription className="text-primary-foreground/80">
                    Your Ticket for the International Conference on Migration
                  </CardDescription>
                </CardHeader>

                <CardContent className="p-8">
                  <div className="grid md:grid-cols-3 gap-8 mb-8">
                    {/* Attendee Info */}
                    <div className="md:col-span-2">
                      <div className="space-y-6">
                        <div>
                          <p className="text-sm text-foreground/60 font-semibold mb-1">ATTENDEE NAME</p>
                          <p className="text-2xl font-bold">
                            {ticketData.firstName} {ticketData.lastName}
                          </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-foreground/60 font-semibold mb-1">TICKET TYPE</p>
                            <p className="text-lg font-semibold">{ticketData.ticketType}</p>
                          </div>
                          <div>
                            <p className="text-sm text-foreground/60 font-semibold mb-1">TICKET ID</p>
                            <div className="flex items-center gap-2">
                              <p className="text-lg font-semibold font-mono">{ticketData.ticketId}</p>
                              <button
                                onClick={copyTicketId}
                                className="p-1 hover:bg-muted rounded transition-colors"
                                title="Copy ticket ID"
                              >
                                <Copy size={16} />
                              </button>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-foreground/60 font-semibold mb-1">EVENT DATE</p>
                            <p className="text-lg font-semibold">{ticketData.eventDate}</p>
                          </div>
                          <div>
                            <p className="text-sm text-foreground/60 font-semibold mb-1">QUANTITY</p>
                            <p className="text-lg font-semibold">{ticketData.quantity} ticket(s)</p>
                          </div>
                        </div>

                        <div className="pt-4 border-t">
                          <p className="text-sm text-foreground/60 font-semibold mb-2">REGISTRATION DETAILS</p>
                          <p className="text-foreground/70">
                            Email: <span className="font-semibold">{ticketData.email}</span>
                          </p>
                          <p className="text-foreground/70">
                            Registered: <span className="font-semibold">{ticketData.registrationDate}</span>
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* QR Code */}
                    <div className="flex flex-col items-center justify-center">
                      <p className="text-sm text-foreground/60 font-semibold mb-4">SCAN TO VERIFY</p>
                      {qrCode && (
                        <img
                          src={qrCode || "/placeholder.svg"}
                          alt="QR Code"
                          className="w-full max-w-xs border-4 border-primary rounded-lg"
                        />
                      )}
                      <p className="text-xs text-foreground/50 mt-4 text-center">Show this QR code at check-in</p>
                    </div>
                  </div>

                  {/* Pricing Summary */}
                  <div className="bg-muted/50 p-4 rounded-lg mb-6 border border-border">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-foreground/70">Ticket ({ticketData.ticketType})</span>
                      <span className="font-semibold">${ticketData.price}</span>
                    </div>
                    <div className="flex justify-between items-center mb-3 pb-3 border-b border-border">
                      <span className="text-foreground/70">Quantity</span>
                      <span className="font-semibold">{ticketData.quantity}</span>
                    </div>
                    <div className="flex justify-between items-center text-lg">
                      <span className="font-bold">Total Amount Paid</span>
                      <span className="font-bold text-primary text-xl">${ticketData.totalAmount}</span>
                    </div>
                  </div>

                  {/* Important Information */}
                  <div className="bg-accent/10 border border-accent/20 p-4 rounded-lg">
                    <p className="font-semibold text-accent mb-2">Important Information:</p>
                    <ul className="text-sm text-foreground/70 space-y-1">
                      <li>• Please arrive 30 minutes before the event starts</li>
                      <li>• Bring a valid ID and your ticket confirmation</li>
                      <li>• Check your email for detailed venue information and parking details</li>
                      <li>• For questions, contact: +234 703 477 8053</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90" onClick={downloadTicket}>
                <Download size={20} className="mr-2" />
                Download Ticket
              </Button>
              <Button size="lg" variant="outline" onClick={() => window.print()}>
                Print Ticket
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="/">Back to Home</a>
              </Button>
            </div>

            {/* Email Confirmation Notice */}
            <div className="mt-12 p-6 bg-muted/30 border border-border rounded-lg">
              <h3 className="font-bold text-lg mb-2">Confirmation Email Sent</h3>
              <p className="text-foreground/70 mb-3">
                A detailed confirmation email with your ticket information has been sent to{" "}
                <span className="font-semibold">{ticketData.email}</span>
              </p>
              <p className="text-sm text-foreground/60">
                If you don't see it in your inbox, please check your spam folder. The email includes:
              </p>
              <ul className="text-sm text-foreground/60 mt-2 ml-4 space-y-1 list-disc">
                <li>Your unique ticket ID and QR code</li>
                <li>Venue location and directions</li>
                <li>Parking and transportation information</li>
                <li>Event schedule and speaker details</li>
                <li>Important event policies and guidelines</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
