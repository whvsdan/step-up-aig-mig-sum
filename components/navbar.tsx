"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/speakers", label: "Speakers" },
    { href: "/schedule", label: "Schedule" },
    { href: "/tickets", label: "Tickets" },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/20 transition-all duration-300 ease-out">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-all duration-300 ease-out">
            <Image src="/logo.png" alt="STEP-UP AID Logo" width={40} height={40} className="h-10 w-auto" />
            <span className="font-bold text-lg hidden sm:inline gradient-text">Migration Summit</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-foreground/70 hover:text-primary transition-all duration-300 ease-out relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
          </div>

          {/* CTA and Mobile Menu Button */}
          <div className="flex items-center gap-2">
            <Link href="/register">
              <Button
                className="hidden sm:inline bg-gradient-to-r from-primary to-secondary hover:shadow-lg transition-all duration-300 ease-out hover:scale-105 active:scale-95 text-white"
                size="sm"
              >
                Register
              </Button>
            </Link>
            <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden border-t border-border/20 py-4 flex flex-col gap-3 animate-slide-down">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-foreground/70 hover:text-primary hover:bg-primary/5 rounded-lg transition-all duration-300 ease-out"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/register" onClick={() => setIsOpen(false)} className="w-full">
              <Button className="w-full bg-gradient-to-r from-primary to-secondary hover:shadow-lg m-4 mt-2 text-white">
                Register
              </Button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
